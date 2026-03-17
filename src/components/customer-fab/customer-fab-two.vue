<!--
 * @Author: Czy
 * @Date: 2024-09-20 15:23:06
 * @FilePath: /museum-wechat/src/components/customer-fab/customer-fab.vue
 *  
-->
<template>
  <slot>
    <view class="consulting-fab" @click="openCustomer">
      <image
        src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/consulting.png"
        mode="aspectFit"
      />
      咨询
    </view>
  </slot>
  <wd-toast />
</template>

<script lang="ts" setup>
//
import { openCustomerServiceChat } from '@/utils/index'
import { GetCustomerInfo } from '@/service/customer'
import { useToast } from 'wot-design-uni'
const toast = useToast()
const extUrl = ref('')
const openCustomer = () => {
  console.log('extUrl', extUrl.value)

  if (!extUrl.value) return toast.show('暂无客服在线')
  openCustomerServiceChat(extUrl.value)
}

onMounted(() => {
  GetCustomerInfo().then((res) => {
    console.log('zzzzzzzz', res.data)
    // extUrl.value = ''
    extUrl.value = res.data?.kfUrl ?? ''
  })
})

defineExpose({
  openCustomer,
})
</script>

<style lang="scss" scoped>
//
.consulting-fab {
  position: fixed;
  right: 20rpx;
  bottom: 50%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  width: 100rpx;
  height: 100rpx;
  font-size: 20rpx;
  color: #5bb4e8;
  background: #ffffff;
  border-radius: 50%;
  box-shadow: 0rpx 6rpx 8rpx 2rpx rgba(91, 180, 232, 0.3);
  image {
    width: 37rpx;
    height: 41rpx;
    margin-bottom: 6rpx;
  }
}
</style>
