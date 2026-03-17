<!--
 * @Author: Czy
 * @Date: 2024-09-20 11:38:32
 * @FilePath: /museum-wechat/src/components/official-explanation-popup/official-explanation-popup.vue
 *  
-->
<template>
  <wd-popup
    v-model="popupShow"
    position="bottom"
    closable
    custom-class="w-[full] rounded-tl-[40rpx] rounded-tr-[40rpx] h-[70vh]"
  >
    <view class="popup-title">{{ props.title }}</view>
    <view class="px-[56rpx] mb-[46rpx]">
      <view class="input-item">
        <wd-input
          custom-class="flex-[1]"
          custom-input-class="!bg-[#f7f7f7] rounded-[20rpx] !px-[32rpx] !h-[110rpx] !text-[30rpx]"
          no-border
          type="text"
          v-model="activationCode"
          placeholder="请输入激活码"
        />
        <wd-button
          custom-class="!bg-gradient-to-r !from-[#5FFBF1] !to-[#86A8E7] !h-[110rpx] !w-[172rpx] !text-[30rpx]"
          @click="handleActivation"
        >
          激活
        </wd-button>
      </view>
      <wd-button size="large" plain block @click="handleTryListen">免费试听</wd-button>
    </view>

    <view class="px-[32rpx]">
      <view class="mb-[16rpx] color-[#333333] text-[24rpx]">提示说明：</view>
      <text class="whitespace-pre-wrap text-[24rpx] line-height-[44rpx] text-[#666666]">
        1.请您先购买或激活后再使用景区导览，可在此输入激活码进行激活；\n
        2.如您已购买或激活过其他景区或城市包商品，请在我的-我的订单中查看。
      </text>
      <view class="mb-[16rpx] color-[#333333] text-[24rpx] mt-[32rpx]">激活流程：</view>
      <text class="whitespace-pre-wrap text-[24rpx] line-height-[44rpx] text-[#666666]">
        1、复制粘贴整条短信到输入框或手动输入激活码(8位数或11位数)；\n 2、点击【确认激活】；\n
        3、确认无误后点击确认【我的订单】头像下方查看会员权益。
      </text>
    </view>
  </wd-popup>
  <wd-toast />
</template>

<script lang="ts" setup>
import { useUserStore } from '@/store'
import { useToast } from 'wot-design-uni'
import { ActivateCode } from '@/service/details/details'
import { navigateTo } from '@/utils/navigateTo'
const toast = useToast()
const props = withDefaults(
  defineProps<{
    title?: string
  }>(),
  {
    title: '景区官方讲解',
  },
)
const popupShow = ref(false)

const activationCode = ref('')
const showPopup = () => {
  popupShow.value = true
}
const hidePopup = () => {
  popupShow.value = false
}

const handleActivation = () => {
  if (!activationCode.value) return toast.show('请输入激活码')

  // 激活
  ActivateCode({ activationCode: activationCode.value }).then((res) => {
    if (res.msg) {
      toast.show(res.msg)
    }
    // 激活成功应该跳转到手绘地图页面
    if (res.code === 200) {
      handleTryListen()
    }
  })
}

const handleTryListen = () => {
  // 试听 - 本地调试
  const skuId = JSON.parse(uni.getStorageSync('voiceProductInfo')).skuId
  const price = JSON.parse(uni.getStorageSync('voiceProductInfo')).price
  navigateTo('/pages-sub/drawing-map/index', {
    webUrl: `https://drawing-map.hitrips.cn/#/?token=${useUserStore()?.userInfo?.token}&skuId=${skuId}&price=${price}`,
  })
  hidePopup()
}

defineExpose({
  showPopup,
  hidePopup,
})
</script>

<style lang="scss" scoped>
.popup-title {
  padding: 64rpx 0;
  font-size: 30rpx;
  font-weight: bold;
  color: #333333;
  text-align: center;
}
.input-item {
  display: flex;
  column-gap: 24rpx;
  align-items: center;
  margin-bottom: 48rpx;
}
</style>
