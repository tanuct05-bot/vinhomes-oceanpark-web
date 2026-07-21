import "server-only";

const API_BASE = "https://api.github.com";

function getConfig() {
  const token = process.env.GITHUB_TOKEN;
  const owner = process.env.GITHUB_OWNER;
  const repo = process.env.GITHUB_REPO;
  if (!token || !owner || !repo) {
    throw new Error(
      "Chưa cấu hình GITHUB_TOKEN / GITHUB_OWNER / GITHUB_REPO trong .env — không thể đăng dữ liệu lên GitHub."
    );
  }
  return { token, owner, repo };
}

function authHeaders(token: string) {
  return {
    Authorization: `Bearer ${token}`,
    Accept: "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28",
  };
}

async function getFileSha(owner: string, repo: string, path: string, token: string): Promise<string | undefined> {
  const res = await fetch(`${API_BASE}/repos/${owner}/${repo}/contents/${encodeURIComponent(path)}`, {
    headers: authHeaders(token),
  });
  if (res.status === 404) return undefined;
  if (!res.ok) throw new Error(`Không đọc được ${path} từ GitHub (HTTP ${res.status}).`);
  const data = await res.json();
  return data.sha as string;
}

async function putFile(owner: string, repo: string, path: string, content: string, token: string, sha?: string) {
  const res = await fetch(`${API_BASE}/repos/${owner}/${repo}/contents/${encodeURIComponent(path)}`, {
    method: "PUT",
    headers: { ...authHeaders(token), "Content-Type": "application/json" },
    body: JSON.stringify({
      message: `Cập nhật danh sách căn hộ (${new Date().toISOString()})`,
      content: Buffer.from(content, "utf-8").toString("base64"),
      sha,
      branch: "main",
    }),
  });
  if (!res.ok) {
    const body = await res.text().catch(() => "");
    throw new Error(`Ghi ${path} lên GitHub thất bại (HTTP ${res.status}): ${body.slice(0, 300)}`);
  }
}

/** Ghi file data/listings.json lên GitHub qua Contents API — Vercel (Git-connected) sẽ tự rebuild sau khi commit xong. */
export async function publishListingsToGitHub(listingsJson: string): Promise<void> {
  const { token, owner, repo } = getConfig();
  const path = "data/listings.json";
  const sha = await getFileSha(owner, repo, path, token);
  await putFile(owner, repo, path, listingsJson, token, sha);
}
