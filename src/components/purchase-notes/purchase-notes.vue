<template>
  <wd-popup
    v-model="popupShow"
    position="bottom"
    closable
    :close-on-click-modal="props.maskClosable"
    :custom-style="`height: calc( 90vh - ${safeAreaInsets?.top + 44}px)`"
    custom-class="w-[full] rounded-tl-[40rpx] rounded-tr-[40rpx]"
  >
    <view class="text-[30rpx] px-[32rpx] pt-[32rpx] pb-[22rpx] border-b-title">
      厦门园林植物园门票成人票-不区分场次
    </view>

    <view class="px-[32rpx] box-border">
      <view class="desc-title mt-[22rpx] mb-[16rpx]">预定说明</view>
      <view class="text-[22rpx] mb-[16rpx]">预定时间：需要在游玩当天的18:00前预订</view>
      <view class="text-[22rpx] mb-[16rpx]">出票速度：平均5秒出票</view>
      <view class="text-[22rpx] mb-[16rpx]">有效期：游玩日期当天有效</view>
      <view class="text-[22rpx] mb-[16rpx]">限购政策：每笔订单最多购买30份</view>
      <view class="text-[22rpx] mb-[32rpx] color-[#999999]">同一手机号每30天最多预订10份</view>

      <view class="desc-title mb-[22rpx]">退款说明</view>
      <view class="table-wrap">
        <view class="bg-[#F6F8FB] px-[32rpx] py-[24rpx] text-[26rpx]">取消时间(当地时间)</view>
        <view class="bg-[#F6F8FB] px-[32rpx] py-[24rpx] text-[26rpx]">损失费用</view>
        <view class="px-[32rpx] py-[24rpx] text-[26rpx] text-[#666666] border-b border-r">
          使用日期后6天(含)之前
        </view>
        <view class="px-[32rpx] py-[24rpx] text-[26rpx] text-[#666666] border-b">0</view>
        <view class="px-[32rpx] py-[24rpx] text-[26rpx] text-[#666666] border-r">
          使用日期后6天之后
        </view>
        <view class="px-[32rpx] py-[24rpx] text-[26rpx] text-[#666666]">100.0%</view>
      </view>
      <view class="text-[#999999] text-[24rpx] mb-[16rpx]">
        如使用优惠，则损失费用按照优惠前金额的比例收取，最高不超 过实付金额。
      </view>
      <view class="text-[#999999] text-[24rpx] mb-[32rpx]">*产品不支持部分退</view>

      <view class="desc-title mb-[16rpx]">使用说明</view>
      <view class="text-[22rpx] mb-[16rpx]">
        适用条件：年龄18周岁(含)~60周岁(不含)(按生日计算年龄，以出行日 期为准)
        补充说明:不含18周岁生日当天
      </view>
      <view class="text-[22rpx] mb-[16rpx]">
        使用方法：凭「有效证件或供应商发送的电子凭证」直接验证使用
      </view>
      <view class="text-[22rpx] mb-[32rpx]">
        使用地址：福建省厦门市思明区虎园路25号植物园西门或南门闸机口刷 码/身份证入园
      </view>

      <view class="desc-title mb-[16rpx]">费用说明</view>
      <view class="text-[22rpx] mb-[16rpx]">费用包含</view>
      <view class="text-[22rpx] mb-[16rpx]">门票：厦门园林植物园门票</view>
      <view class="text-[22rpx] mb-[16rpx] whitespace-pre-wrap">
        补充说明：\n 主要入口：虎园路西大门(包括步行通道、车行通道)、南门。
      </view>
      <view class="text-[22rpx] mb-[16rpx]">
        费用包含补充说明：门票仅限指定游玩日当天内有效，有效期内仅限入园1次
      </view>
    </view>
  </wd-popup>
</template>

<script lang="ts" setup>
const emit = defineEmits(['onSuccess'])
const { safeAreaInsets } = uni.getWindowInfo()
const props = withDefaults(
  defineProps<{
    maskClosable?: boolean
  }>(),
  {
    maskClosable: true,
  },
)
const popupShow = ref(false)

const showPopup = () => {
  popupShow.value = true
}

defineExpose({
  showPopup,
})
</script>

<style lang="scss" scoped>
.qa-cell-wrap {
  display: flex;
  flex-direction: column;
  row-gap: 24rpx;
  .problem-cell {
    display: flex;
    column-gap: 16rpx;
    align-items: center;
    &-mark {
      padding: 1rpx 6rpx;
      font-weight: 500;
      color: #ffffff;
      background-color: rgba(255, 127, 54, 0.8);
      border-radius: 4rpx 12rpx 4rpx 12rpx;
    }
  }
  .answer-cell {
    display: flex;
    column-gap: 16rpx;
    align-items: center;
    &-mark {
      padding: 1rpx 6rpx;
      font-weight: 500;
      color: #ffffff;
      background-color: #5bb4e8;
      border-radius: 12rpx 4rpx 12rpx 4rpx;
    }
  }
}

.desc-title {
  position: relative;
  display: inline-block;
  padding-left: 16rpx;
  font-size: 30rpx;
  font-weight: bold;
  &::after {
    position: absolute;
    top: 29%;
    left: 0;
    width: 6rpx;
    height: 60%;
    content: '';
    background: #5bb4e8;
  }
}

.border-b-title {
  border-bottom: 1px solid rgba(0, 0, 0, 0.1);
}
.border-r {
  border-right: 1px solid #f3f3f3;
}

.border-b {
  border-bottom: 1px solid #f3f3f3;
}

.table-wrap {
  display: grid;
  grid-template-columns: 66% 34%;
  margin-bottom: 24rpx;
  overflow: hidden;
  border: 1px solid #f3f3f3;
  border-radius: 10rpx;
}
</style>
