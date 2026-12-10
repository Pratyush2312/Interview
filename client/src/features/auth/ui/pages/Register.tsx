
import { Link } from "react-router";
import useAuth from "../../hooks/useAuth";

const Register = () => {
  const { registerForm, handleRegister } = useAuth();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = registerForm;

  return (
    <main className="flex min-h-screen items-center justify-center bg-neutral-950 px-6 text-white">
      <div className="w-full max-w-sm">
        <h1 className="text-3xl font-semibold tracking-tight">
          Create an account
        </h1>

        <p className="mt-2 text-sm text-neutral-400">
          Enter your details to get started.
        </p>

        <form onSubmit={handleSubmit(handleRegister)} className="mt-8 space-y-5">
          <div className="space-y-2">
            <label className="text-sm" htmlFor="name">
              Full name
            </label>

            <input
              id="name"
              type="text"
              placeholder="Enter your name"
              autoComplete="name"
              {...register("name", {
                required: "Name is required",
              })}
              className="w-full rounded-md border border-neutral-800 bg-neutral-900 px-4 py-3 text-sm outline-none transition-colors placeholder:text-neutral-600 focus:border-neutral-500"
            />

            {errors.name && (
              <p className="text-xs text-red-400">{errors.name.message}</p>
            )}
          </div>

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
              placeholder="Create a password"
              autoComplete="new-password"
              {...register("password", {
                required: "Password is required",
                minLength: {
                  value: 8,
                  message: "Minimum 8 characters required",
                },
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
            {isSubmitting ? "Creating account..." : "Create account"}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-neutral-400">
          Already have an account?{" "}
          <Link to="/login" className="text-white hover:underline">
            Sign in
          </Link>
        </p>
      </div>
    </main>
  );
};

export default Register;
