import { AuthSideBar } from "@components/Auth/Layout/AuthSideBar";

export default function Layout({ children }) {
  return (
    <>
    <div className="flex min-h-svh flex-col items-center justify-center bg-muted p-6 md:p-10">
    <div className="w-full max-w-sm md:max-w-3xl">
      <div className="grid p-0 md:grid-cols-2">
        {children}
        <AuthSideBar />
      </div>
      </div>
      </div>
    </>
  );
}
