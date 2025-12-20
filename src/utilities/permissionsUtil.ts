// import { Navigate } from "react-router-dom";

// // permissionsUtil.js
// export function buildPermissionMap(permissions) {
//   if (!permissions) {
//     Navigate("/")
//     return;
//   }
//   const map = {};

//   permissions?.forEach((p) => {
//     if (!map[p.moduleName]) {
//       map[p.moduleName] = {};
//     }
//     map[p.moduleName][p.actionName] = p.permission;
//   });

//   return map;
// }

// export function hasPermission(map, moduleName, actionName, permission) {
//   return map[moduleName]?.[actionName] === permission;
// }

// permissionsUtil.ts

export type PermissionMap = {
  [moduleName: string]: {
    [actionName: string]: boolean;
  };
};

/**
 * Converts string permissions into a permission map
 * Example: "Can Create Users"
 */
export function buildPermissionMap(
  permissions?: string[]
): PermissionMap | undefined {
  if (!permissions) return;

  const map: PermissionMap = {};

  permissions.forEach((permission) => {
    // Remove "Can " and split remaining words
    const cleaned = permission.replace(/^Can\s+/i, "");
    const parts = cleaned.split(" ");

    if (parts.length < 2) return;

    const actionName = parts[0]; // Create, Read, Update, Delete
    const moduleName = parts.slice(1).join(" "); // Users, Audit Trail Report

    if (!map[moduleName]) {
      map[moduleName] = {};
    }

    map[moduleName][actionName] = true;
  });

  return map;
}

export function hasPermission(
  map: PermissionMap,
  moduleName: string,
  actionName: string
): boolean {
  return Boolean(map[moduleName]?.[actionName]);
}