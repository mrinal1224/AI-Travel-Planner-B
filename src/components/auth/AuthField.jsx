function AuthField({ label, type = 'text', name, value, onChange, placeholder, error }) {
  return (
    <div>
      <label htmlFor={name} className="mb-1 block text-sm font-medium text-slate-700">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className={`w-full rounded-md border px-3 py-2 text-sm outline-none transition ${
          error ? 'border-rose-400 focus:border-rose-500' : 'border-slate-300 focus:border-brand-500'
        }`}
      />
      {error ? <p className="mt-1 text-xs text-rose-600">{error}</p> : null}
    </div>
  )
}

export default AuthField
