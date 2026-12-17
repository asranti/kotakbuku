// Formatting utilities for dates, numbers, and badge styles
export const Formatters = {
  formatDate(dateString) {
    if (!dateString) return '-';
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('id-ID', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    }).format(date);
  },

  formatRelativeDays(targetDateString) {
    if (!targetDateString) return '';
    const now = new Date();
    const target = new Date(targetDateString);
    const diffTime = target - now;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays < 0) {
      return `Terlambat ${Math.abs(diffDays)} hari`;
    } else if (diffDays === 0) {
      return 'Batas hari ini';
    } else if (diffDays === 1) {
      return '1 hari lagi';
    } else {
      return `${diffDays} hari lagi`;
    }
  },

  getStatusBadge(status) {
    switch (status) {
      case 'available':
        return { text: 'Tersedia', class: 'badge-success', icon: 'check' };
      case 'borrowed':
        return { text: 'Sedang Dipinjam', class: 'badge-warning', icon: 'clock' };
      case 'reserved':
        return { text: 'Dalam Reservasi', class: 'badge-info', icon: 'sparkles' };
      case 'maintenance':
        return { text: 'Perawatan', class: 'badge-neutral', icon: 'info' };
      case 'pending':
        return { text: 'Menunggu Persetujuan', class: 'badge-warning', icon: 'clock' };
      case 'shipping':
      case 'approved':
        return { text: 'Dalam Pengiriman', class: 'badge-info', icon: 'truck' };
      case 'active':
        return { text: 'Sedang Dibaca', class: 'badge-primary', icon: 'bookOpen' };
      case 'returned':
        return { text: 'Selesai / Kembali', class: 'badge-success', icon: 'check' };
      case 'rejected':
        return { text: 'Ditolak', class: 'badge-danger', icon: 'x' };
      default:
        return { text: status, class: 'badge-neutral', icon: 'info' };
    }
  },

  getCategoryColor(category) {
    return this.getCategoryTheme(category);
  },

  getCategoryTheme(category) {
    const map = {
      'Komik Anak': { color: '#10B981', border: '#10B981', bg: '#ECFDF5', text: '#065F46' },
      'Buku Anak': { color: '#2874C5', border: '#2874C5', bg: '#EFF6FF', text: '#1E40AF' },
      'Travel Humor': { color: '#EC4899', border: '#EC4899', bg: '#FDF2F8', text: '#9D174D' },
      'Parenting': { color: '#8B5CF6', border: '#8B5CF6', bg: '#F5F3FF', text: '#5B21B6' },
      'Bisnis dan Keuangan': { color: '#F59E0B', border: '#F59E0B', bg: '#FFFBEB', text: '#92400E' },
      'Agama Islam': { color: '#059669', border: '#059669', bg: '#ECFDF5', text: '#065F46' },
      'Seni & Desain': { color: '#6366F1', border: '#6366F1', bg: '#EEF2FF', text: '#3730A3' },
      'Pengembangan Diri': { color: '#14B8A6', border: '#14B8A6', bg: '#F0FDFA', text: '#115E59' },
      'Novel': { color: '#475569', border: '#475569', bg: '#F8FAFC', text: '#334155' }
    };
    return map[category] || { color: '#2874C5', border: '#2874C5', bg: '#EFF6FF', text: '#1E40AF' };
  }
};
