<!--
 * @Author: Czy
 * @Date: 2024-09-20 15:23:06
 * @FilePath: /luxury-travel/src/components/customer-fab/customer-fab.vue
 *  
-->
<template>
  <slot>
    <movable-area class="moveRange">
      <movable-view
        v-if="isShow"
        class="consulting-fab"
        @click="openCustomer"
        :style="{ bottom: props.bottom }"
        :x="moveData.x"
        :y="moveData.y"
        direction="all"
        :out-of-bounds="true"
        @change="onChange"
        inertia
      >
        <image
          src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/luxury-travel/kf-icon.png"
          mode="aspectFit"
        />
      </movable-view>
    </movable-area>
  </slot>
  <wd-toast />
</template>

<script lang="ts" setup>
//
import { openCustomerServiceChat, useThrottle, useDebounce } from '@/utils/index'
import { GetCustomerInfo } from '@/service/customer'
import { useToast } from 'wot-design-uni'
const props = defineProps<{
  bottom: string
}>()
const moveData = ref({
  x: '730rpx',
  y: '428rpx',
})
const toast = useToast()
const extUrl = ref('')
const openCustomer = () => {
  // console.log('extUrl', extUrl.value)

  if (!extUrl.value) return toast.show('暂无客服在线')
  openCustomerServiceChat(extUrl.value)
}
const blacklist = ['pages/login/index']
const isShow = ref(true)
onMounted(() => {
  const currentRoute = getCurrentPages()[getCurrentPages().length - 1].route

  console.log('currentRoute', currentRoute)
  if (blacklist.includes(currentRoute)) {
    isShow.value = false
    return
  }

  GetCustomerInfo().then((res) => {
    extUrl.value = res.data?.kfUrl ?? ''
  })
})
const onChange = useDebounce((e) => {
  // console.log('zzzzzz', e)
  if (e.detail.x < 150) {
    moveData.value.x = '0rpx'
    moveData.value.y = e.detail.y
  } else {
    moveData.value.x = '730rpx'
    moveData.value.y = e.detail.y
  }
}, 200)

defineExpose({
  openCustomer,
})
</script>

<style lang="scss" scoped>
//
.consulting-fab {
  // z-index: 999;
  // position: fixed;

  display: flex;

  justify-content: center;
  width: 162rpx;
  height: 162rpx;
  font-size: 20rpx;
  pointer-events: auto;
  image {
    width: 162rpx;
    height: 162rpx;
  }
}
.moveRange {
  position: fixed;
  right: 10rpx;
  bottom: 20%;
  z-index: 9;
  width: 730rpx;
  height: 60%;
  pointer-events: none;

  // background-color: pink;
}
</style>
