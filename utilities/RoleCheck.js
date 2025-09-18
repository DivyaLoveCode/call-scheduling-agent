"use client";
import { useSession } from "next-auth/react";

export function HasModulePermission({ slug, children }) {
  const { data: session } = useSession();
  var hasPermission = true;

  if (session?.user?.role_id == 2) {
    if (slug == "/admin-panel") {
      hasPermission = false;
    }
  }
  // if (session?.user?.role_id == 1) {
  //   hasPermission = true;
  // } else {
  //   if (session?.user?.module_slugs?.length > 0) {
  //     var result = session?.user?.module_slugs.filter((module) =>
  //       module.startsWith(slug)
  //     );
  //     if (result.length > 0) {
  //       hasPermission = true;
  //     }
  //   }
  // }
  if (hasPermission) {
    return <>{children}</>;
  } else {
    return null;
  }
}

export function IsEmployee({ children }) {
  const { data: session } = useSession();
  if (session?.user?.role_id == 2) {
    return <>{children}</>;
  } else {
    return null;
  }
}
