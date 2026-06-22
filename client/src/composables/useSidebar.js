import { ref, computed, onMounted, onUnmounted } from 'vue'

// Shared state across all components
const isCollapsed = ref(false)

export function useSidebar() {
  // Auto-collapse on smaller screens
  const checkScreenSize = () => {
    if (window.innerWidth < 1024) {
      isCollapsed.value = true
    }
  }

  onMounted(() => {
    checkScreenSize()
    window.addEventListener('resize', checkScreenSize)
  })

  onUnmounted(() => {
    window.removeEventListener('resize', checkScreenSize)
  })

  const toggleSidebar = () => {
    isCollapsed.value = !isCollapsed.value
  }

  const sidebarWidth = computed(() => {
    return isCollapsed.value ? '70px' : '260px'
  })

  return {
    isCollapsed,
    toggleSidebar,
    sidebarWidth
  }
}
