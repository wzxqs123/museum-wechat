<template>
  <view class="explain-item" @click="openOfficialExplanationPopup">
    <view class="explain-item-left">
      <view class="text-[30rpx] text-[#333333] mb-[12rpx] w-full ellipsis-1">
        {{ props.voiceProductItem.name }}
      </view>
      <view class="icon-wrap">
        <view class="icon-item show-divider">
          <image
            class="icon-img"
            src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/position.svg"
            mode="scaleToFill"
          />
          <text class="text-[22rpx]">{{ props.voiceProductItem.subScenicNum }}个</text>
        </view>
        <view class="icon-item show-divider">
          <image
            class="icon-img"
            src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/time.svg"
            mode="scaleToFill"
          />
          <text class="text-[20rpx]">
            {{ `${(props.voiceProductItem.totalSeconds / 3600).toFixed(1)}h` }}
          </text>
        </view>
        <view class="icon-item">
          <image
            class="icon-img"
            src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/headset.svg"
            mode="scaleToFill"
          />
          <text class="text-[20rpx]">{{ props.voiceProductItem.viewNum }}</text>
        </view>
      </view>
      <view class="logo-item">
        <image
          class="logo-img"
          src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/logo-circular.png"
          mode="scaleToFill"
        />
        <text class="pr-[24rpx] text-[20rpx]">管界行</text>
        <text class="text-[20rpx]">官方讲解</text>
      </view>
      <view class="tag-item-wrap">
        <view
          v-for="(item, index) in props.voiceProductItem.tags"
          :key="index"
          :class="`tag-item-${index + 1}`"
        >
          {{ item }}
        </view>
      </view>
    </view>
    <view class="explain-item-right">
      <view class="post-roll-price">
        <text class="text-[#999999] text-[22rpx]">券后</text>
        <view class="text-[#FF7F36]">
          <text class="text-[22rpx] font-bold">￥</text>
          <text class="text-[44rpx] font-bold pr-[4rpx]">{{ props.voiceProductItem.price }}</text>
          <text class="text-[20rpx]">/次</text>
        </view>
      </view>
      <view class="original-price">￥{{ props.voiceProductItem.originPrice }}/次</view>
    </view>
  </view>

  <official-explanation-popup
    ref="officialExplanationPopupRef"
    :title="props.voiceProductItem.name"
  ></official-explanation-popup>
</template>

<script lang="ts" setup>
import { VoiceProductList } from '@/service/details/details.d'
import { useUserStore } from '@/store'
const props = defineProps<{
  voiceProductItem: VoiceProductList
}>()

const officialExplanationPopupRef = ref()

// 打开门票代订服务说明
const openOfficialExplanationPopup = () => {
  uni.setStorageSync('voiceProductInfo', JSON.stringify(props.voiceProductItem))
  officialExplanationPopupRef.value.showPopup()
}
</script>

<style lang="scss" scoped>
.explain-item {
  display: grid;
  grid-template-columns: calc(100% - 110px) 110px;
  padding: 24rpx;
  background: rgba(255, 181, 32, 0.04);
  border: 1rpx solid #ffb520;
  border-radius: 8rpx;
  &-left {
    display: flex;
    flex-direction: column;
    align-items: center;
  }
}

.icon-wrap {
  display: flex;
  width: 100%;
  margin-bottom: 12rpx;
  color: #666666;
  .icon-item {
    display: inline-flex;
    align-items: center;
    .icon-img {
      width: 24rpx;
      height: 24rpx;
      margin-right: 8rpx;
    }
  }
  .show-divider {
    position: relative;
    padding-right: 16rpx;
    margin-right: 16rpx;
    &::after {
      position: absolute;
      top: 20%;
      right: 0;
      width: 1px;
      height: 60%;
      content: '';
      background: rgba(0, 0, 0, 0.1);
    }
  }
}

.logo-item {
  display: flex;
  align-items: center;
  width: 100%;
  margin-bottom: 16rpx;
  color: #666666;
  .logo-img {
    width: 36rpx;
    height: 36rpx;
    margin-right: 16rpx;
  }
}
.tag-item-wrap {
  display: flex;
  align-items: center;
  width: 100%;
  .tag-item-1 {
    display: inline-block;
    padding: 2rpx 12rpx;
    margin-right: 24rpx;
    font-size: 20rpx;
    color: #ffffff;
    background: linear-gradient(131deg, #9be0ff 0%, #65c6ff 100%);
    border-radius: 8rpx;
  }
  .tag-item-2 {
    display: inline-block;
    padding: 2rpx 12rpx;
    font-size: 20rpx;
    color: #ffffff;
    background: linear-gradient(131deg, #9ae3ec 0%, #77d1d8 100%);
    border-radius: 8rpx;
  }
}

.explain-item-right {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding-left: 12rpx;
  .post-roll-price {
    display: flex;
    column-gap: 8rpx;
    align-items: baseline;
    margin-bottom: 8rpx;
  }
  .original-price {
    font-size: 22rpx;
    color: #666666;
    text-decoration-line: line-through;
  }
}
</style>
