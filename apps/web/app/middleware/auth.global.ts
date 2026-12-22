const PUBLIC_PATHS = ['/login', '/glossary']

export default defineNuxtRouteMiddleware((to) => {
  const { loggedIn } = useUserSession()

  if (to.path === '/login' && loggedIn.value) {
    return navigateTo('/')
  }

  if (PUBLIC_PATHS.includes(to.path)) {
    return
  }

  if (!loggedIn.value) {
    return navigateTo('/login')
  }
})
