import type { ModalMode, Project } from "./types";
import ProjectFormModal from "./ProjectFormModal";
import DeleteProjectModal from "./DeleteProjectModal";

type ProjectModalProps = {
  mode: ModalMode;
  project: Project | null;
  onClose: () => void;
  onSaved: (project: Project) => void;
  onDeleted: (projectId: string) => void;
  setLoading: (value: boolean) => void;
  loading: boolean;
};

export default function ProjectModal({
  mode,
  project,
  onClose,
  onSaved,
  onDeleted,
  setLoading,
  loading,
}: ProjectModalProps) {
  if (mode === "delete") {
    return (
      <DeleteProjectModal
        project={project}
        onClose={onClose}
        onDeleted={onDeleted}
        setLoading={setLoading}
        loading={loading}
      />
    );
  }

  return (
    <ProjectFormModal
      mode={mode}
      project={project}
      onClose={onClose}
      onSaved={onSaved}
      setLoading={setLoading}
      loading={loading}
    />
  );
}
