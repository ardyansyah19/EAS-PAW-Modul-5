import { PUBLIC_API_URL } from "$env/static/public";
import { getToken, type AuthUser } from "./auth";
import type { Buku } from "./data-cadangan";

export interface FieldError {
  field: string;
  message: string;
}

export interface ApiResult<T> {
  ok: boolean;
  status: number;
  data?: T;
  message?: string;
  errors?: FieldError[];
}

async function request<T>(
  path: string,
  options: RequestInit = {}
): Promise<ApiResult<T>> {
  const token = getToken();
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    ...(options.headers as Record<string, string> | undefined),
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  try {
    const res = await fetch(`${PUBLIC_API_URL}${path}`, {
      ...options,
      headers,
    });

    const json = await res.json().catch(() => ({}));

    if (!res.ok) {
      return {
        ok: false,
        status: res.status,
        message: json.message || "Permintaan gagal",
        errors: json.errors || [],
      };
    }

    return {
      ok: true,
      status: res.status,
      data: json.data as T,
      message: json.message,
    };
  } catch {
    return {
      ok: false,
      status: 0,
      message: "Tidak dapat terhubung ke server API",
    };
  }
}

export function listBukuApi(): Promise<ApiResult<Buku[]>> {
  return request<Buku[]>("/buku");
}

export function tambahBukuApi(payload: Omit<Buku, "id">): Promise<ApiResult<Buku>> {
  return request<Buku>("/buku", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export function ubahBukuApi(
  id: number,
  payload: Partial<Omit<Buku, "id">>
): Promise<ApiResult<Buku>> {
  return request<Buku>(`/buku/${id}`, {
    method: "PUT",
    body: JSON.stringify(payload),
  });
}

export function hapusBukuApi(id: number): Promise<ApiResult<null>> {
  return request<null>(`/buku/${id}`, {
    method: "DELETE",
  });
}

export function registerApi(payload: {
  nama: string;
  email: string;
  password: string;
}): Promise<ApiResult<AuthUser>> {
  return request<AuthUser>("/auth/register", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export function loginApi(payload: {
  email: string;
  password: string;
}): Promise<ApiResult<{ token: string; anggota: AuthUser }>> {
  return request<{ token: string; anggota: AuthUser }>("/auth/login", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}
