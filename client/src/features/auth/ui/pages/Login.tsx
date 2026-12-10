import { Link } from "react-router";
import useAuth from "../../hooks/useAuth";

const Login = () => {
  const { loginForm, handleLogin } = useAuth();
  const { register, handleSubmit, formState: { errors,isSubmitting} } = loginForm;
  return (
    <main className="flex min-h-screen items-center justify-center bg-neutral-950 px-6 text-white">
      <div className="w-full max-w-sm">
        <h1 className="text-3xl font-semibold tracking-tight">Welcome back</h1>

        <p className="mt-2 text-sm text-neutral-400">
          Enter your credentials to continue.
        </p>

        <form onSubmit={handleSubmit(handleLogin)} className="mt-8 space-y-5">
          <div className="space-y-2">
            <label className="text-sm" htmlFor="email">
              Email
            </label>

            <input
              id="email"
              type="email"
              placeholder="you@example.com"
              autoComplete="email"
              {...register("email", {
                required: "Email is required",
              })}
              className="w-full rounded-md border border-neutral-800 bg-neutral-900 px-4 py-3 text-sm outline-none transition-colors placeholder:text-neutral-600 focus:border-neutral-500"
            />

            {errors.email && (
              <p className="text-xs text-red-400">{errors.email.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <label className="text-sm" htmlFor="password">
              Password
            </label>

            <input
              id="password"
              type="password"
              placeholder="Enter your password"
              autoComplete="current-password"
              {...register("password", {
                required: "Password is required",
              })}
              className="w-full rounded-md border border-neutral-800 bg-neutral-900 px-4 py-3 text-sm outline-none transition-colors placeholder:text-neutral-600 focus:border-neutral-500"
            />

            {errors.password && (
              <p className="text-xs text-red-400">{errors.password.message}</p>
            )}
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full cursor-pointer rounded-md bg-white py-3 text-sm font-medium text-black transition-colors hover:bg-neutral-200 disabled:opacity-50">
            {isSubmitting ? "Signing in..." : "Sign in"}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-neutral-400">
          Don't have an account?{" "}
          <Link to="/register" className="text-white hover:underline">
            Register
          </Link>
        </p>
      </div>
    </main>
  );
};

export default Login;
