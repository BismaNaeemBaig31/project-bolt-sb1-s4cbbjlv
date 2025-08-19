import React, { useEffect, useState } from "react";
import { donationService, DonationData } from "../../services/donationService";
import { useToast } from "../../hooks/useToast";
import { Plus, Save, Trash2, Edit, CheckCircle, XCircle } from "lucide-react";
import LoadingSpinner from "../ui/LoadingSpinner";

const DonationManagement = () => {
  const [donations, setDonations] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [modalData, setModalData] = useState<Partial<DonationData> | null>(null);
  const [saving, setSaving] = useState(false);
  const { showSuccess, showError } = useToast();

  const fetchDonations = async () => {
    setLoading(true);
    try {
      const data = await donationService.getDonations();
      setDonations(data);
    } catch (error: any) {
      showError("Failed to fetch donations: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDonations();
  }, []);

  const handleAdd = () => {
    setModalData({
      amount: 0,
      currency: "PKR",
      donor_name: "",
      donor_email: "",
      category: "General Fund",
      payment_method: "manual"
    });
    setShowModal(true);
  };

  const handleSave = async (data: DonationData) => {
    setSaving(true);
    try {
      // Remove donation_appeal_id if it's empty or undefined
      const donationData = { ...data };
      if (!donationData.donation_appeal_id || donationData.donation_appeal_id.trim() === '') {
        delete donationData.donation_appeal_id;
      }
      
      await donationService.createDonation(donationData);
      showSuccess("Donation added successfully!");
      setShowModal(false);
      fetchDonations();
    } catch (error: any) {
      showError("Failed to add donation: " + error.message);
    } finally {
      setSaving(false);
    }
  };

  const handleStatusChange = async (id: string, status: "completed" | "failed") => {
    setSaving(true);
    try {
      await donationService.updateDonationStatus(id, status);
      showSuccess(`Donation marked as ${status}`);
      fetchDonations();
    } catch (error: any) {
      showError("Failed to update status: " + error.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold mb-4">Donation Management</h2>
        <button
          onClick={handleAdd}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2"
        >
          <Plus className="w-4 h-4" />
          <span>Add Donation</span>
        </button>
      </div>
      {loading ? (
        <div className="flex justify-center py-8">
          <LoadingSpinner size="lg" />
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Donor</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Amount</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Currency</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Category</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {donations.map((donation) => (
                <tr key={donation.id}>
                  <td className="px-6 py-4 whitespace-nowrap">{donation.donor_name}</td>
                  <td className="px-6 py-4 whitespace-nowrap">{donation.donor_email}</td>
                  <td className="px-6 py-4 whitespace-nowrap">{donation.amount}</td>
                  <td className="px-6 py-4 whitespace-nowrap">{donation.currency}</td>
                  <td className="px-6 py-4 whitespace-nowrap">{donation.category}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 py-1 text-xs rounded-full ${donation.status === "completed" ? "bg-green-100 text-green-800" : donation.status === "failed" ? "bg-red-100 text-red-800" : "bg-yellow-100 text-yellow-800"}`}>{donation.status}</span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">{new Date(donation.created_at).toLocaleDateString()}</td>
                  <td className="px-6 py-4 whitespace-nowrap flex space-x-2">
                    <button
                      onClick={() => handleStatusChange(donation.id, "completed")}
                      className="text-green-600 hover:text-green-900"
                      disabled={donation.status === "completed" || saving}
                    >
                      <CheckCircle className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleStatusChange(donation.id, "failed")}
                      className="text-red-600 hover:text-red-900"
                      disabled={donation.status === "failed" || saving}
                    >
                      <XCircle className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {showModal && (
        <DonationModal
          data={modalData}
          onClose={() => setShowModal(false)}
          onSave={handleSave}
          saving={saving}
        />
      )}
    </div>
  );
};

const DonationModal = ({ data, onClose, onSave, saving }: { data: Partial<DonationData> | null; onClose: () => void; onSave: (data: DonationData) => void; saving: boolean }) => {
  const [form, setForm] = useState<DonationData>({
    amount: data?.amount || 0,
    currency: data?.currency || "PKR",
    donor_name: data?.donor_name || "",
    donor_email: data?.donor_email || "",
    donor_phone: data?.donor_phone || "",
    category: data?.category || "General Fund",
    payment_method: data?.payment_method || "manual"
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(form);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full">
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <h3 className="text-xl font-bold mb-4">Add Donation</h3>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Donor Name</label>
            <input
              type="text"
              name="donor_name"
              value={form.donor_name}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Donor Email</label>
            <input
              type="email"
              name="donor_email"
              value={form.donor_email}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Donor Phone (optional)</label>
            <input
              type="tel"
              name="donor_phone"
              value={form.donor_phone || ""}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Amount</label>
            <input
              type="number"
              name="amount"
              value={form.amount}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg"
              required
              min="0"
              step="0.01"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Currency</label>
            <select
              name="currency"
              value={form.currency}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg"
              required
            >
              <option value="PKR">PKR</option>
              <option value="USD">USD</option>
              <option value="EUR">EUR</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
            <select
              name="category"
              value={form.category}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg"
              required
            >
              <option value="General Fund">General Fund</option>
              <option value="Education">Education</option>
              <option value="Healthcare">Healthcare</option>
              <option value="Emergency Relief">Emergency Relief</option>
              <option value="Orphan Sponsorship">Orphan Sponsorship</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Payment Method</label>
            <select
              name="payment_method"
              value={form.payment_method}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg"
              required
            >
              <option value="manual">Manual Entry</option>
              <option value="cash">Cash</option>
              <option value="bank_transfer">Bank Transfer</option>
              <option value="online">Online Payment</option>
            </select>
          </div>
          <div className="flex justify-end space-x-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white px-4 py-2 rounded-lg flex items-center space-x-2"
            >
              {saving ? <LoadingSpinner size="sm" color="text-white" /> : <Save className="w-4 h-4" />}
              <span>{saving ? "Saving..." : "Save"}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default DonationManagement;