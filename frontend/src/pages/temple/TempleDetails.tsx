/**
 * Temple details page: hero header plus tabbed sections for story,
 * gallery, location, timings, facilities, nearby essentials, and
 * reviews. Owners/admins see edit and delete actions.
 */

import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  FiArrowLeft,
  FiEdit2,
  FiGlobe,
  FiInstagram,
  FiFacebook,
  FiMail,
  FiPhone,
  FiTrash2,
  FiYoutube,
} from "react-icons/fi";
import { useTemple, useDeleteTemple } from "@/hooks/queries/useTemples";
import { useAuth } from "@/hooks/useAuth";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Spinner } from "@/components/ui/Spinner";
import { Modal } from "@/components/ui/Modal";
import { TempleGallery } from "@/components/temple/TempleGallery";
import { TempleFacilities } from "@/components/temple/TempleFacilities";
import { TempleTimings } from "@/components/temple/TempleTimings";
import { TempleReviews } from "@/components/temple/TempleReviews";
import { NearbyPlaces } from "@/components/temple/NearbyPlaces";
import { TempleMapView } from "@/components/common/TempleMapView";
import { env } from "@/config/env";
import { TEMPLE_STATUS_LABELS, TEMPLE_TYPE_LABELS } from "@/config/constants";
import { resolveImageUrl } from "@/utils/formatters";
import { toast } from "@/utils/toast";
import { extractErrorMessage } from "@/api/axiosClient";

const TABS = ["Story", "Gallery", "Location", "Timings", "Facilities", "Nearby", "Reviews"] as const;
type Tab = (typeof TABS)[number];

const statusVariant: Record<string, "success" | "warning" | "danger"> = {
  verified: "success",
  pending: "warning",
  rejected: "danger",
};

export default function TempleDetails() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { data: temple, isLoading } = useTemple(id);
  const deleteMutation = useDeleteTemple();
  const [activeTab, setActiveTab] = useState<Tab>("Story");
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);

  if (isLoading) {
    return (
      <div className="flex justify-center py-24">
        <Spinner size="lg" />
      </div>
    );
  }

  if (!temple) {
    return (
      <div className="mx-auto max-w-3xl px-6 py-24 text-center">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Temple not found</h2>
        <Link to="/temples" className="mt-4 inline-block text-primary-600">
          Back to temples
        </Link>
      </div>
    );
  }

  const canModify = user && (user.role === "admin" || user.id === temple.owner_id);
  const imageUrl = resolveImageUrl(temple.temple_image, env.UPLOADS_BASE_URL);

  const handleDelete = async () => {
    try {
      await deleteMutation.mutateAsync(temple.id);
      toast.success("Temple deleted successfully");
      navigate("/temples");
    } catch (error) {
      toast.error(extractErrorMessage(error));
    }
  };

  return (
    <div>
      <div className="relative h-72 w-full overflow-hidden bg-gray-200 dark:bg-gray-800 sm:h-96">
        {imageUrl ? (
          <img src={imageUrl} alt={temple.temple_name} className="h-full w-full object-cover" />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-6xl font-display text-gray-300 dark:text-gray-600">
            {temple.temple_name.charAt(0)}
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

        <button
          onClick={() => navigate(-1)}
          className="absolute left-5 top-5 flex h-9 w-9 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-sm hover:bg-white/30"
          aria-label="Go back"
        >
          <FiArrowLeft size={18} />
        </button>

        <div className="absolute bottom-0 left-0 w-full p-6">
          <div className="mx-auto flex max-w-6xl items-end justify-between">
            <div>
              <Badge variant={statusVariant[temple.status]} className="mb-2">
                {TEMPLE_STATUS_LABELS[temple.status]}
              </Badge>
              <h1 className="font-display text-2xl font-bold text-white sm:text-4xl">
                {temple.temple_name}
              </h1>
              <p className="mt-1 text-sm text-white/80">
                {TEMPLE_TYPE_LABELS[temple.temple_type]} · {temple.city}, {temple.state}
              </p>
            </div>
            {canModify && (
              <div className="flex gap-2">
                <Link to={`/temples/${temple.id}/edit`}>
                  <Button size="sm" variant="secondary">
                    <FiEdit2 size={14} /> Edit
                  </Button>
                </Link>
                <Button size="sm" variant="danger" onClick={() => setIsDeleteOpen(true)}>
                  <FiTrash2 size={14} /> Delete
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-6 py-8">
        <div className="mb-6 flex flex-wrap gap-4 text-sm text-gray-600 dark:text-gray-400">
          {temple.mobile && (
            <span className="flex items-center gap-1.5">
              <FiPhone size={14} /> {temple.mobile}
            </span>
          )}
          {temple.email && (
            <span className="flex items-center gap-1.5">
              <FiMail size={14} /> {temple.email}
            </span>
          )}
          {temple.website && (
            <a href={temple.website} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 hover:text-primary-600">
              <FiGlobe size={14} /> Website
            </a>
          )}
          {temple.facebook && (
            <a href={temple.facebook} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 hover:text-primary-600">
              <FiFacebook size={14} /> Facebook
            </a>
          )}
          {temple.instagram && (
            <a href={temple.instagram} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 hover:text-primary-600">
              <FiInstagram size={14} /> Instagram
            </a>
          )}
          {temple.youtube && (
            <a href={temple.youtube} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 hover:text-primary-600">
              <FiYoutube size={14} /> YouTube
            </a>
          )}
        </div>

        <div className="mb-6 flex gap-1 overflow-x-auto border-b border-gray-200 dark:border-gray-800">
          {TABS.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`shrink-0 border-b-2 px-4 py-2.5 text-sm font-medium transition-colors ${
                activeTab === tab
                  ? "border-primary-600 text-primary-600"
                  : "border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div>
          {activeTab === "Story" && (
            <div className="space-y-4">
              {temple.description && (
                <p className="text-sm leading-relaxed text-gray-700 dark:text-gray-300">{temple.description}</p>
              )}
              {temple.temple_story && (
                <div>
                  <h3 className="mb-2 text-base font-semibold text-gray-900 dark:text-gray-100">Temple Story</h3>
                  <p className="whitespace-pre-line text-sm leading-relaxed text-gray-600 dark:text-gray-400">
                    {temple.temple_story}
                  </p>
                </div>
              )}
              {temple.founder && (
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  <strong className="text-gray-700 dark:text-gray-300">Founder:</strong> {temple.founder}
                </p>
              )}
              {temple.established_year && (
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  <strong className="text-gray-700 dark:text-gray-300">Established:</strong> {temple.established_year}
                </p>
              )}
              {temple.trust_name && (
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  <strong className="text-gray-700 dark:text-gray-300">Trust:</strong> {temple.trust_name}
                  {temple.trust_registration_number && ` (Reg. No. ${temple.trust_registration_number})`}
                </p>
              )}
            </div>
          )}

          {activeTab === "Gallery" && <TempleGallery images={temple.gallery_images} />}

          {activeTab === "Location" && (
            <div>
              <p className="mb-4 text-sm text-gray-600 dark:text-gray-400">{temple.address}</p>
              <TempleMapView
                latitude={temple.latitude}
                longitude={temple.longitude}
                templeName={temple.temple_name}
                address={temple.address}
              />
            </div>
          )}

          {activeTab === "Timings" && <TempleTimings temple={temple} />}
          {activeTab === "Facilities" && <TempleFacilities temple={temple} />}
          {activeTab === "Nearby" && <NearbyPlaces temple={temple} />}
          {activeTab === "Reviews" && <TempleReviews templeId={temple.id} />}
        </div>
      </div>

      <Modal isOpen={isDeleteOpen} onClose={() => setIsDeleteOpen(false)} title="Delete Temple" size="sm">
        <p className="text-sm text-gray-600 dark:text-gray-400">
          Are you sure you want to delete <strong>{temple.temple_name}</strong>? This action cannot be
          undone.
        </p>
        <div className="mt-6 flex justify-end gap-3">
          <Button variant="outline" onClick={() => setIsDeleteOpen(false)}>
            Cancel
          </Button>
          <Button variant="danger" isLoading={deleteMutation.isPending} onClick={handleDelete}>
            Delete
          </Button>
        </div>
      </Modal>
    </div>
  );
}
