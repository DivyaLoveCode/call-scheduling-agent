import { AuthSideNav } from "@components/Auth/Layout/AuthSideNav";

export default function Layout({ children }) {
  return (
    <>
    <div className="flex min-h-svh flex-col items-center justify-center bg-muted p-6 md:p-10">
    <div className="w-full max-w-sm md:max-w-3xl">
      <div className="grid p-0 md:grid-cols-2">
        {children}
        <AuthSideNav />
      </div>
      </div>
      </div>
    </>
  );
}
