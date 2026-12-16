import { supabase } from "./supabase.js";

export async function rowsFor(code) {
  const { data, error } = await supabase
    .from("docs")
    .select("path,data")
    .like("path", `rooms/${code}%`);
  if (error) throw error;
  return data;
}

export async function put(path, data) {
  const parent = path.slice(0, path.lastIndexOf("/"));
  const { error } = await supabase.from("docs").upsert({ path, parent, data });
  if (error) throw error;
}

export async function remove(path) {
  await supabase.from("docs").delete().eq("path", path);
}