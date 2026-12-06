export type StorageFolder =
  | "avatars"
  | "documents"
  | "project"
  | "project/screenshots";

function getApiBaseUrl(): string {
  return (import.meta.env.VITE_API_URL || "").replace(/\/+$/, "");
}

/**
 * Solicita uma Signed Upload URL autenticada ao backend e faz upload direto do arquivo
 * para o Supabase Storage, sem depender de permissão anônima no bucket.
 */
export async function uploadFileViaSignedUrl(
  file: File,
  folder: StorageFolder,
  jwtToken: string | null,
): Promise<string> {
  if (!jwtToken) {
    throw new Error("Sessão expirada. Faça login novamente para enviar arquivos.");
  }

  const extension = file.name.split(".").pop()?.toLowerCase() || "bin";
  const apiUrl = getApiBaseUrl();

  const signRes = await fetch(`${apiUrl}/api/storage/signed-upload`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${jwtToken}`,
    },
    body: JSON.stringify({ folder, extension }),
  });

  if (!signRes.ok) {
    const errorBody = await signRes.json().catch(() => null);
    throw new Error(
      errorBody?.message || "Erro ao solicitar URL assinada para upload.",
    );
  }

  const { signedUrl, publicUrl } = (await signRes.json()) as {
    signedUrl: string;
    publicUrl: string;
  };

  const uploadRes = await fetch(signedUrl, {
    method: "PUT",
    headers: {
      "Content-Type": file.type || "application/octet-stream",
      "x-upsert": "true",
    },
    body: file,
  });

  if (!uploadRes.ok) {
    throw new Error(`Erro no upload para o Supabase Storage (${uploadRes.status}).`);
  }

  return publicUrl;
}

/**
 * Remove arquivos órfãos do bucket `portfolio` através da rota autenticada do backend.
 * Falhas são registradas apenas como aviso para não bloquear o CMS.
 */
export async function removeStorageFilesByUrls(
  urls: (string | null | undefined)[],
  jwtToken: string | null,
): Promise<void> {
  if (!jwtToken) return;

  const validUrls = Array.from(
    new Set(urls.filter((u): u is string => Boolean(u && u.trim()))),
  );
  if (validUrls.length === 0) return;

  try {
    const apiUrl = getApiBaseUrl();
    const res = await fetch(`${apiUrl}/api/storage`, {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${jwtToken}`,
      },
      body: JSON.stringify({ urls: validUrls }),
    });

    if (!res.ok) {
      console.warn(
        `[Storage] Falha ao remover arquivos órfãos (status ${res.status}).`,
      );
    }
  } catch (err) {
    console.warn("[Storage] Erro ao remover arquivos órfãos:", err);
  }
}
