import { useFormik } from 'formik';

const Login = () => {
  const formik = useFormik({
    initialValues: { email: '', password: '' },
    onSubmit: (values) => {
      console.log(values);
      alert(`Email: ${values.email}`);
    }
  });

  return (
    <section className="max-w-md space-y-6">
      <div>
        <h2 className="text-2xl font-semibold">Login</h2>
        <p className="mt-1 text-sm text-slate-300">
          Formik is wired up and ready for validation logic.
        </p>
      </div>
      <form className="space-y-4" onSubmit={formik.handleSubmit}>
        <div className="space-y-1">
          <label className="text-sm" htmlFor="email">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            className="w-full rounded-md border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-slate-100"
            value={formik.values.email}
            onChange={formik.handleChange}
          />
        </div>
        <div className="space-y-1">
          <label className="text-sm" htmlFor="password">
            Password
          </label>
          <input
            id="password"
            name="password"
            type="password"
            className="w-full rounded-md border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-slate-100"
            value={formik.values.password}
            onChange={formik.handleChange}
          />
        </div>
        <button
          type="submit"
          className="rounded-md bg-indigo-500 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-400"
        >
          Sign in
        </button>
      </form>
    </section>
  );
};

export default Login;
