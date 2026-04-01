import { useState } from "react";

export default function Form({ onAddCard }) {
  const [card, setCard] = useState({
    url: "",
    username: "",
    password: "",
    color: "",
    category: "",
  });
  const [errors, setErrors] = useState({});

  function handleChange(e) {
    const { name, value } = e.target;
    setCard({ ...card, [name]: value });
    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));
  }

  function handleClear() {
    setCard({
      url: "",
      username: "",
      password: "",
      color: "",
      category: "",
    });
  }

  return (
    <div className="max-w-7xl mx-auto mt-8 px-4">
      <form className="mb-10 rounded-2xl border border-neutral-800 bg-gradient-to-br from-neutral-900/70 to-neutral-800/40 p-8 shadow-2xl shadow-black/40 backdrop-blur">
        <div className="mb-8 flex flex-col gap-3">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-blue-400">
            New bookmark
          </p>
          <h2 className="text-2xl font-semibold">
            Store website credentials safely
          </h2>
          <p className="text-sm text-neutral-400">
            Fill the details below. Your brand color helps us render a matching
            favicon.
          </p>
        </div>

        <div className="space-y-6">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {/*Website URL Input*/}
            <label className="flex flex-col gap-3 rounded-2xl border border-neutral-800 bg-neutral-900/60 p-5 text-sm transition focus-within:border-blue-500 focus-within:bg-neutral-900 focus-within:shadow-lg focus-within:shadow-blue-500/10">
              <span className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
                Website URL
              </span>
              {errors?.url && (
                <span className="text-xs text-red-500">{errors.url}</span>
              )}

              <input
                type="url"
                placeholder="https://example.com"
                className="w-full bg-transparent text-base text-white placeholder:text-neutral-500 focus:outline-none"
                name="url"
                value={card.url}
                onChange={handleChange}
              />
              <span className="text-xs text-neutral-500">
                Include https:// for best results.
              </span>
            </label>

            {/*Color Picker*/}
            <div className="rounded-2xl border border-neutral-800 bg-neutral-900/60 p-5 text-sm transition focus-within:border-blue-500 focus-within:bg-neutral-900 focus-within:shadow-lg focus-within:shadow-blue-500/10">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
                    Favicon color
                  </p>
                  <p className="text-xs text-neutral-500">
                    Select the accent color we should render.
                  </p>
                </div>
                {errors.color && (
                  <span className="text-xs text-red-500">{errors.color}</span>
                )}
                <input
                  type="color"
                  className="h-12 w-12 cursor-pointer rounded-full border border-neutral-700 bg-neutral-800 p-1 shadow-inner shadow-black/50"
                  name="color"
                  value={card.color}
                  onChange={handleChange}
                />
              </div>
              <div className="mt-5 flex items-center gap-3 text-xs text-neutral-500">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-neutral-700 bg-neutral-800/80 text-[10px] font-semibold uppercase text-neutral-400">
                  Hex
                </span>
                <span>Matches any brand primary color.</span>
              </div>
            </div>

            {/*Category Select*/}
            <label className="flex flex-col gap-3 rounded-2xl border border-neutral-800 bg-neutral-900/60 p-5 text-sm transition focus-within:border-blue-500 focus-within:bg-neutral-900 focus-within:shadow-lg focus-within:shadow-blue-500/10">
              <span className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
                Category
              </span>
              {errors.category && (
                <span className="text-xs text-red-500">{errors.category}</span>
              )}
              <select
                className="w-full bg-transparent text-base text-white outline-none"
                name="category"
                value={card.category}
                onChange={handleChange}
              >
                <option value="" className="bg-neutral-900 text-white">
                  Select category
                </option>
                <option value="Social" className="bg-neutral-900 text-white">
                  Social
                </option>
                <option value="Video" className="bg-neutral-900 text-white">
                  Video
                </option>
                <option value="Design" className="bg-neutral-900 text-white">
                  Design
                </option>
                <option value="Streaming" className="bg-neutral-900 text-white">
                  Streaming
                </option>
                <option
                  value="Productivity"
                  className="bg-neutral-900 text-white"
                >
                  Productivity
                </option>
                <option
                  value="Entertainment"
                  className="bg-neutral-900 text-white"
                >
                  Entertainment
                </option>
                <option value="Shopping" className="bg-neutral-900 text-white">
                  Shopping
                </option>
                <option value="Music" className="bg-neutral-900 text-white">
                  Music
                </option>
              </select>
              <span className="text-xs text-neutral-500">
                Helps you filter quicker later.
              </span>
            </label>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {/*Username Input*/}
            <label className="flex flex-col gap-3 rounded-2xl border border-neutral-800 bg-neutral-900/60 p-5 text-sm transition focus-within:border-blue-500 focus-within:bg-neutral-900 focus-within:shadow-lg focus-within:shadow-blue-500/10">
              <span className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
                Username
              </span>
              {errors.username && (
                <span className="text-xs text-red-500">{errors.username}</span>
              )}
              <input
                type="text"
                placeholder="Enter username"
                className="w-full bg-transparent text-base text-white placeholder:text-neutral-500 focus:outline-none"
                name="username"
                value={card.username}
                onChange={handleChange}
              />
              <span className="text-xs text-neutral-500">
                Use workspace or personal handle.
              </span>
            </label>

            {/*Password Input*/}
            <label className="flex flex-col gap-3 rounded-2xl border border-neutral-800 bg-neutral-900/60 p-5 text-sm transition focus-within:border-blue-500 focus-within:bg-neutral-900 focus-within:shadow-lg focus-within:shadow-blue-500/10">
              <span className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
                Password
              </span>
              {errors.password && (
                <span className="text-xs text-red-500">{errors.password}</span>
              )}
              <input
                type="password"
                placeholder="Enter password"
                className="w-full bg-transparent text-base text-white placeholder:text-neutral-500 focus:outline-none"
                name="password"
                value={card.password}
                onChange={handleChange}
              />
              <span className="text-xs text-neutral-500">
                Choose at least 6 characters.
              </span>
            </label>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div className="text-xs text-neutral-500">
            By submitting you confirm the entry is safe to store.
          </div>
          <div className="flex flex-1 justify-end gap-3">
            <button
              type="reset"
              className="w-full rounded-full border border-neutral-700 px-6 py-3 text-sm font-semibold text-neutral-200 transition hover:border-neutral-500 hover:text-white md:w-auto"
              onClick={handleClear}
            >
              Clear
            </button>
            <button
              type="submit"
              className="w-full rounded-full bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-500 md:w-auto"
              onClick={(e) => {
                e.preventDefault();
                const newErrors = {};

                if (!card.url.trim()) {
                  newErrors.url = "URL is required";
                }
                if (!card.username.trim()) {
                  newErrors.username = "Username is required";
                }
                if (!card.password.trim()) {
                  newErrors.password = "Password is required";
                }
                if (!card.category) {
                  newErrors.category = "Category is required";
                }
                setErrors(newErrors);
                if (Object.keys(newErrors).length === 0) {
                  console.log("Submitting", card);
                  onAddCard(card);

                  setCard({
                    url: "",
                    username: "",
                    password: "",
                    color: "",
                    category: "",
                  });
                }
              }}
            >
              Add Bookmark
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
