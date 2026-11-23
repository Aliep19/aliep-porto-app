"use client";

import { useMemo, useState } from "react";
import {
  Award,
  BadgeCheck,
  Plus,
  Search,
  ShieldCheck,
  X,
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";

import AwardCertificationCard from "./AwardCertificationCard";
import AwardCertificationModal from "./AwardCertificationModal";
import AwardCertificationDeleteModal from "./AwardCertificationDeleteModal";

import type { AwardCertification } from "./AwardCertificationForm";

type Props = {
  initialItems: AwardCertification[];
};

type ModalType = "create" | "edit" | "delete" | null;

const BUCKET_NAME = "portfolio";

export default function AwardsCertificationsManager({
  initialItems,
}: Props) {
  const [items, setItems] = useState(initialItems);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");

  const [modal, setModal] = useState<ModalType>(null);
  const [selected, setSelected] = useState<AwardCertification | null>(null);

  const [message, setMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [refreshing, setRefreshing] = useState(false);

  const supabase = useMemo(() => createClient(), []);

  const certificationsCount = items.filter(
    (item) => item.type === "certification"
  ).length;

  const awardsCount = items.filter(
    (item) => item.type === "award"
  ).length;

  const filteredItems = items.filter((item) => {
    const keyword = search.toLowerCase();

    const matchesSearch =
      item.title.toLowerCase().includes(keyword) ||
      item.issuer.toLowerCase().includes(keyword) ||
      item.type.toLowerCase().includes(keyword);

    const matchesFilter =
      filter === "all" || item.type === filter;

    return matchesSearch && matchesFilter;
  });

  const getCredentialUrl = (value: string | null) => {
    if (!value) return null;

    // Link eksternal langsung digunakan.
    if (/^https?:\/\//i.test(value)) return value;

    // Path Storage diubah menjadi public URL.
    const { data } = supabase.storage
      .from(BUCKET_NAME)
      .getPublicUrl(value);

    return data.publicUrl;
  };

  const refreshItems = async () => {
    setRefreshing(true);
    setErrorMessage("");

    try {
      const { data, error } = await supabase
        .from("awards_certifications")
        .select("*")
        .order("issue_date", { ascending: false });

      if (error) throw error;

      setItems(data ?? []);
      return true;
    } catch (error) {
      console.error(error);
      setErrorMessage("Gagal memperbarui data awards & certifications.");
      return false;
    } finally {
      setRefreshing(false);
    }
  };

  const openCreate = () => {
    setSelected(null);
    setMessage("");
    setErrorMessage("");
    setModal("create");
  };

  const openEdit = (item: AwardCertification) => {
    setSelected(item);
    setMessage("");
    setErrorMessage("");
    setModal("edit");
  };

  const openDelete = (item: AwardCertification) => {
    setSelected(item);
    setMessage("");
    setErrorMessage("");
    setModal("delete");
  };

  const closeModal = () => {
    setModal(null);
    setSelected(null);
  };

  const handleSaved = async () => {
    const success = await refreshItems();

    if (success) {
      setMessage(
        modal === "edit"
          ? "Credential berhasil diperbarui."
          : "Credential berhasil ditambahkan."
      );
    }

    closeModal();
  };

  const handleDeleted = async () => {
    const success = await refreshItems();

    if (success) {
      setMessage("Credential berhasil dihapus.");
    }

    closeModal();
  };

  return (
    <div className="space-y-7">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="mb-2 flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-cyan-400">
            <Award size={15} />
            Portfolio Management
          </div>

          <h1 className="text-2xl font-bold tracking-tight text-white">
            Awards & Certifications
          </h1>

          <p className="mt-2 text-sm text-slate-400">
            Kelola sertifikasi, penghargaan, dan credential yang kamu miliki.
          </p>
        </div>

        <button
          type="button"
          onClick={openCreate}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-cyan-400 px-4 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300"
        >
          <Plus size={17} />
          Add Credential
        </button>
      </div>

      {/* Notifications */}
      {message && (
        <div className="flex items-center justify-between rounded-lg border border-emerald-500/20 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-300">
          <span>{message}</span>
          <button
            type="button"
            onClick={() => setMessage("")}
            className="ml-3"
          >
            <X size={16} />
          </button>
        </div>
      )}

      {errorMessage && (
        <div className="flex items-center justify-between rounded-lg border border-rose-500/20 bg-rose-500/10 px-4 py-3 text-sm text-rose-300">
          <span>{errorMessage}</span>
          <button
            type="button"
            onClick={() => setErrorMessage("")}
            className="ml-3"
          >
            <X size={16} />
          </button>
        </div>
      )}

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <StatCard
          label="Total Credentials"
          value={items.length}
          icon={<BadgeCheck size={19} />}
        />

        <StatCard
          label="Certifications"
          value={certificationsCount}
          icon={<ShieldCheck size={19} />}
        />

        <StatCard
          label="Awards"
          value={awardsCount}
          icon={<Award size={19} />}
        />
      </div>

      {/* Search and Filter */}
      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search
            size={17}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500"
          />

          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search title, issuer, or type..."
            className="w-full rounded-lg border border-white/10 bg-[#151d26] py-3 pl-11 pr-4 text-sm text-white outline-none placeholder:text-slate-600 focus:border-cyan-400"
          />
        </div>

        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="rounded-lg border border-white/10 bg-[#151d26] px-4 py-3 text-sm text-slate-300 outline-none focus:border-cyan-400"
        >
          <option value="all">All Types</option>
          <option value="certification">Certification</option>
          <option value="award">Award</option>
        </select>
      </div>

      {/* Result information */}
      <div className="flex items-center justify-between">
        <p className="text-xs text-slate-500">
          Showing{" "}
          <span className="font-semibold text-slate-300">
            {filteredItems.length}
          </span>{" "}
          of {items.length} credentials
        </p>

        <button
          type="button"
          onClick={refreshItems}
          disabled={refreshing}
          className="text-xs font-medium text-cyan-400 transition hover:text-cyan-300 disabled:opacity-50"
        >
          {refreshing ? "Refreshing..." : "Refresh"}
        </button>
      </div>

      {/* Content */}
      {filteredItems.length === 0 ? (
        <div className="rounded-xl border border-dashed border-white/10 bg-[#151d26]/50 px-5 py-16 text-center">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-white/5 text-slate-500">
            <Award size={23} />
          </div>

          <h3 className="font-semibold text-white">
            {items.length === 0
              ? "Belum ada credential"
              : "Credential tidak ditemukan"}
          </h3>

          <p className="mx-auto mt-2 max-w-sm text-sm text-slate-500">
            {items.length === 0
              ? "Tambahkan sertifikasi atau penghargaan pertamamu untuk ditampilkan di sini."
              : "Coba gunakan kata kunci atau filter yang berbeda."}
          </p>

          {items.length === 0 && (
            <button
              type="button"
              onClick={openCreate}
              className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-cyan-400 hover:text-cyan-300"
            >
              <Plus size={16} />
              Tambah Credential
            </button>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {filteredItems.map((item) => (
            <AwardCertificationCard
              key={item.id}
              item={item}
              onEdit={openEdit}
              onDelete={openDelete}
              getCredentialUrl={getCredentialUrl}
            />
          ))}
        </div>
      )}

      {/* Create / Edit Modal */}
      <AwardCertificationModal
        isOpen={modal === "create" || modal === "edit"}
        item={selected}
        onClose={closeModal}
        onSuccess={handleSaved}
      />

      {/* Delete Modal */}
      <AwardCertificationDeleteModal
        isOpen={modal === "delete"}
        item={selected}
        onClose={closeModal}
        onSuccess={handleDeleted}
      />
    </div>
  );
}

function StatCard({
  label,
  value,
  icon,
}: {
  label: string;
  value: number;
  icon: React.ReactNode;
}) {
  return (
    <div className="rounded-xl border border-white/10 bg-[#151d26] p-5">
      <div className="flex items-center justify-between">
        <p className="text-sm text-slate-400">{label}</p>
        <div className="rounded-lg bg-cyan-400/10 p-2 text-cyan-300">
          {icon}
        </div>
      </div>

      <p className="mt-4 text-2xl font-bold tabular-nums text-white">
        {value}
      </p>
    </div>
  );
}