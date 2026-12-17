import { redirect } from "next/navigation";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import type { TeamName, UserRole } from "@/lib/supabase/types";
import type { EntityConfig } from "./config";

export interface Staff {
  userId: string;
  email: string;
  fullName: string;
  role: UserRole;
  team: TeamName | null;
}

export async function getStaff(): Promise<Staff | null> {
  const supabase = await createServerSupabaseClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return null;

  const { data: profile } = await supabase
    .from("users")
    .select("id, email, full_name, role, team")
    .eq("id", user.id)
    .maybeSingle();
  if (!profile) return null;

  return {
    userId: profile.id,
    email: profile.email,
    fullName: profile.full_name,
    role: profile.role,
    team: profile.team,
  };
}

export async function requireStaff(): Promise<Staff> {
  const staff = await getStaff();
  if (!staff) redirect("/admin/login");
  return staff;
}

export function canWriteEntity(staff: Staff, config: EntityConfig): boolean {
  return config.writeRoles.includes(staff.role);
}
