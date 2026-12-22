<script setup lang="ts">
import type { FormSubmitEvent } from '@nuxt/ui'
import { loginSchema, type LoginInput } from '#shared/schemas/auth'

definePageMeta({ title: 'Login' })

const errorMessage = ref<string | null>(null)
const isSubmitting = ref(false)
const { fetch: refreshSession } = useUserSession()

const state = reactive<Partial<LoginInput>>({
  email: undefined,
  password: undefined,
})

async function onSubmit(event: FormSubmitEvent<LoginInput>) {
  errorMessage.value = null
  isSubmitting.value = true

  try {
    await $fetch('/api/auth/login', { method: 'POST', body: event.data })
    await refreshSession()
    await navigateTo('/')
  } catch (error) {
    const status = (error as { statusCode?: number }).statusCode
    errorMessage.value =
      status === 401
        ? 'Invalid email or password'
        : 'Something went wrong on our side. Please try again in a moment.'
  } finally {
    isSubmitting.value = false
  }
}
</script>

<template>
  <UForm
    :schema="loginSchema"
    :state="state"
    class="space-y-4 max-w-sm"
    @submit="onSubmit"
  >
    <UFormField label="Email" name="email">
      <UInput v-model="state.email" type="email" class="w-full" />
    </UFormField>
    <UFormField label="Password" name="password">
      <UInput v-model="state.password" type="password" class="w-full" />
    </UFormField>
    <UAlert
      v-if="errorMessage"
      color="error"
      variant="subtle"
      :title="errorMessage"
    />
    <UButton type="submit" label="Login" :loading="isSubmitting" />
  </UForm>
</template>
