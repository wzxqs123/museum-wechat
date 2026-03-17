<template>
  <wd-form ref="form" :model="model">
    <wd-cell-group border>
      <wd-input
        label="姓名"
        label-width="100px"
        prop="fullName"
        clearable
        v-model="model.fullName"
        placeholder="请输入姓名"
        :rules="[{ required: true, message: '请填写姓名' }]"
      />
      <wd-input
        label="手机号码"
        label-width="100px"
        prop="phone"
        clearable
        v-model="model.phone"
        placeholder="请输入手机号码"
        :rules="[{ required: true, validator: phoneValidator, message: '请填写手机号码' }]"
      />
      <wd-picker
        label-width="100px"
        prop="identity"
        :columns="identityColumns"
        label="身份"
        placeholder="请如实选择你的身份"
        v-model="model.identity"
      />
      <wd-input
        label="身份证"
        label-width="100px"
        use-label-slot
        prop="certificateNumber"
        clearable
        v-model="model.certificateNumber"
        placeholder="选填，购买门票时必填"
        :rules="[{ required: false, validator: cardValidator, message: '请填写身份证' }]"
      ></wd-input>
    </wd-cell-group>
  </wd-form>
</template>

<script setup lang="ts">
import { validIdCard } from '@/utils/common'
import { isMobile } from '@/utils/validator'
import type { TravelBaseInfo } from '@/service/travel'
import { IdentityType, CertificateType, IdentityNameType } from '@/service/travel'

const props = defineProps<{
  data: TravelBaseInfo | Record<string, any>
}>()

const emit = defineEmits<{
  (e: 'submit', value: TravelBaseInfo): void
}>()

const form = ref()
const identityColumns = ref([
  {
    label: IdentityNameType[IdentityType.ADULT],
    value: IdentityType.ADULT,
  },
  {
    label: IdentityNameType[IdentityType.CHILD],
    value: IdentityType.CHILD,
  },
  {
    label: IdentityNameType[IdentityType.OLD_PEOPLE],
    value: IdentityType.OLD_PEOPLE,
  },
])

const model = ref<TravelBaseInfo | Record<string, any>>({
  fullName: '',
  phone: '',
  certificateType: CertificateType.IDENTITY_CARD,
  certificateNumber: '',
  identity: '',
})

watch(
  () => props.data,
  (value) => {
    if (value) {
      model.value = value
    }
  },
)

const phoneValidator = (val) => {
  const result = isMobile(val)
  if (!result) {
    return Promise.reject('请输入正确的手机号')
  }
  return Promise.resolve()
}

const cardValidator = (val) => {
  if (!val) {
    return Promise.resolve()
  }
  const result = validIdCard(val)
  if (!result.check) {
    return Promise.reject(result.error)
  }
  return Promise.resolve()
}

const submit = () => {
  form.value
    .validate()
    .then(({ valid, errors }) => {
      if (valid) {
        emit('submit', model.value as TravelBaseInfo)
      }
    })
    .catch((error) => {
      console.log(error, 'error')
    })
}

defineExpose({
  submit,
})
</script>

<style lang="scss" scoped></style>
