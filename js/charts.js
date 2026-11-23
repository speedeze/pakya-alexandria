/**
 * مشروع باكية | Pakya - منظومة المواقف الذكية لمحافظة الإسكندرية
 * الرسوم البيانية التفاعلية (Chart.js) للدراسة الفنية والمالية v1.0.0
 */

let capacityChartInstance = null;
let capitalChartInstance = null;

function getThemeColors() {
  const isLight = document.documentElement.getAttribute('data-theme') === 'light';
  return {
    textColor: isLight ? '#0B1F3A' : '#F8FAFC',
    textMuted: isLight ? '#64748B' : '#94A3B8',
    gridColor: isLight ? 'rgba(11, 31, 58, 0.08)' : 'rgba(255, 255, 255, 0.08)',
    accentPrimary: isLight ? '#0D9488' : '#00E599',
    accentSecondary: isLight ? '#0B1F3A' : '#38BDF8',
    accentGold: isLight ? '#D97706' : '#F59E0B',
    accentDanger: isLight ? '#E11D48' : '#F43F5E',
    bgCard: isLight ? '#FFFFFF' : '#111827'
  };
}

// 1. رسم بياني لمقارنة السعة الهندسية (Capacity Comparison) في technical.html
function initCapacityChart() {
  const ctx = document.getElementById('capacityChart');
  if (!ctx) return;

  const colors = getThemeColors();

  if (capacityChartInstance) {
    capacityChartInstance.destroy();
  }

  capacityChartInstance = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: [
        'موقف سطحي مفتوح تقليدي (1500م²)',
        'جراج خرساني عادي (بدون روافع)',
        'جراج باكية الذكي (بدروم + روافع هيدروليكية)'
      ],
      datasets: [{
        label: 'السعة الاستيعابية (عدد السيارات)',
        data: [65, 160, 450],
        backgroundColor: [
          'rgba(148, 163, 184, 0.4)',
          'rgba(56, 189, 248, 0.45)',
          colors.accentPrimary
        ],
        borderColor: [
          '#94A3B8',
          '#38BDF8',
          colors.accentPrimary
        ],
        borderWidth: 2,
        borderRadius: 8,
        barThickness: 45
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          display: false
        },
        tooltip: {
          rtl: true,
          titleFont: { family: 'IBM Plex Sans Arabic', size: 14 },
          bodyFont: { family: 'Space Grotesk', size: 14 },
          callbacks: {
            label: function(context) {
              return ` السعة: ${context.raw} سيارة (${context.dataIndex === 2 ? '+300% كفاءة مضاعفة' : 'سعة محدودة'})`;
            }
          }
        }
      },
      scales: {
        x: {
          ticks: {
            color: colors.textColor,
            font: { family: 'IBM Plex Sans Arabic', size: 12, weight: '500' }
          },
          grid: { display: false }
        },
        y: {
          beginAtZero: true,
          max: 500,
          ticks: {
            color: colors.textMuted,
            font: { family: 'Space Grotesk', size: 12 },
            stepSize: 100
          },
          grid: {
            color: colors.gridColor
          }
        }
      }
    }
  });
}

// 2. رسم بياني لهيكل رأس المال (Capital Structure Comparison) في financials.html
function initCapitalStructureChart() {
  const ctx = document.getElementById('capitalStructureChart');
  if (!ctx) return;

  const colors = getThemeColors();

  if (capitalChartInstance) {
    capitalChartInstance.destroy();
  }

  capitalChartInstance = new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels: [
        'السيناريو الموصى به: أصول وتجهيزات إنشائية وهيدروليكية (75%)',
        'السيناريو الموصى به: رأس مال عامل وتشغيل وسيولة طارئة (25%)',
        'السيناريو التقليدي: شراء الأرض والأصول الثابتة (90%)',
        'السيناريو التقليدي: رأس مال عامل مقيد (10%)'
      ],
      datasets: [
        {
          label: 'السيناريو الموصى به (حق انتفاع)',
          data: [75, 25],
          backgroundColor: [
            colors.accentPrimary,
            colors.accentSecondary
          ],
          borderColor: colors.bgCard,
          borderWidth: 3,
          weight: 1.5
        },
        {
          label: 'السيناريو التقليدي (شراء أرض)',
          data: [90, 10],
          backgroundColor: [
            'rgba(244, 63, 94, 0.6)',
            'rgba(148, 163, 184, 0.3)'
          ],
          borderColor: colors.bgCard,
          borderWidth: 3,
          weight: 0.8
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      cutout: '55%',
      plugins: {
        legend: {
          position: 'bottom',
          rtl: true,
          labels: {
            color: colors.textColor,
            font: { family: 'IBM Plex Sans Arabic', size: 11 },
            boxWidth: 12,
            padding: 14
          }
        },
        tooltip: {
          rtl: true,
          titleFont: { family: 'IBM Plex Sans Arabic', size: 13 },
          bodyFont: { family: 'Space Grotesk', size: 13 }
        }
      }
    }
  });
}

// تحديث الرسوم عند تغيير النمط الفاتح/الداكن
window.onPakyaThemeChange = function() {
  if (capacityChartInstance) initCapacityChart();
  if (capitalChartInstance) initCapitalStructureChart();
};

document.addEventListener('DOMContentLoaded', () => {
  initCapacityChart();
  initCapitalStructureChart();
});
