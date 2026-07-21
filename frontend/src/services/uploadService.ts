import { apiClient } from "@/api/axiosClient";

export const uploadService = {

  // -----------------------------
  // Temple Image
  // -----------------------------
  async uploadTempleImage(templeId: number, file: File) {

    const formData = new FormData();

    formData.append("file", file);

    const response = await apiClient.post(
      `/uploads/temples/${templeId}/image`,
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      }
    );

    return response.data;
  },

  // -----------------------------
  // Gallery Images
  // -----------------------------
  async uploadGallery(templeId: number, files: File[]) {

    const formData = new FormData();

    files.forEach((file) => {
      formData.append("files", file);
    });

    const response = await apiClient.post(
      `/uploads/temples/${templeId}/gallery`,
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      }
    );

    return response.data;
  },

  // -----------------------------
  // Manual Daily Data
  // -----------------------------
  async addDailyData(data: any) {

    const response = await apiClient.post(
      "/daily-data",
      data
    );

    return response.data;
  },

  // -----------------------------
  // CSV Upload
  // -----------------------------
  async uploadDailyCSV(file: File) {

    const formData = new FormData();

    formData.append("file", file);

    const response = await apiClient.post(
      "/daily-data/upload-csv",
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      }
    );

    return response.data;
  },

  // -----------------------------
  // Download CSV Template
  // -----------------------------
  downloadTemplate() {

    window.open(
      "http://localhost:8000/api/v1/daily-data/download-template",
      "_blank"
    );
  },

};