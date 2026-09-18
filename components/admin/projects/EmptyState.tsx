type EmptyStateProps = {
  onAddProject: () => void;
};

export default function EmptyState({ onAddProject }: EmptyStateProps) {
  return (
    <div className="rounded-2xl border border-dashed bg-white px-6 py-16 text-center shadow-sm">
      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-gray-100 text-2xl">
        +
      </div>

      <h2 className="mt-5 text-lg font-semibold text-gray-900">
        Belum ada project
      </h2>

      <p className="mx-auto mt-2 max-w-md text-sm text-gray-500">
        Tambahkan project pertama untuk mulai membangun portfolio kamu.
      </p>

      <button
        type="button"
        onClick={onAddProject}
        className="mt-6 rounded-xl bg-gray-900 px-5 py-3 text-sm font-semibold text-white hover:bg-gray-800"
      >
        Add Project
      </button>
    </div>
  );
}
