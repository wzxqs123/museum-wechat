<!--
 * @Author: Czy
 * @Date: 2024-09-18 18:37:15
 * @FilePath: /museum-wechat/src/components/qa-cell/qa-cell.vue
 *  
-->
<template>
  <view class="qa-cell-wrap">
    <view class="problem-cell">
      <view class="problem-cell-mark text-[22rpx]">
        <text class="relative z-9">问</text>
        <view class="red-tag"></view>
      </view>
      <text class="text-sm ellipsis-2">
        {{ problem }}
      </text>
    </view>
    <view class="answer-cell">
      <view class="answer-cell-mark text-[22rpx]">
        <text class="relative z-9">答</text>

        <view class="blue-tag"></view>
      </view>
      <view class="text-sm ellipsis-3">
        {{ answer }}
      </view>
    </view>
  </view>
  <view v-if="showBorderBottom" class="bg-[rgba(0,0,0,0.1)] h-[1rpx] w-full my-[32rpx]"></view>
</template>

<script lang="ts" setup>
defineProps<{ problem: string; answer: string; showBorderBottom?: boolean }>()
</script>

<style lang="scss" scoped>
.qa-cell-wrap {
  display: flex;
  flex-direction: column;
  row-gap: 24rpx;
  .problem-cell {
    display: flex;
    column-gap: 16rpx;
    align-items: start;
    &-mark {
      position: relative;

      padding: 2rpx 10rpx;
      font-weight: 500;
      color: #ffffff;
      background-color: #ff5d15;
      border-radius: 10rpx;
      .red-tag {
        position: absolute;
        top: -10rpx; /* 调整尖角的位置 */
        left: 14rpx; /* 调整尖角的位置 */

        border-color: transparent transparent transparent #ff5d15;
        border-style: solid;
        border-width: 14rpx;
      }
    }
  }
  .answer-cell {
    display: flex;
    column-gap: 16rpx;
    align-items: start;
    &-mark {
      position: relative;

      padding: 1rpx 10rpx;
      font-weight: 500;
      color: #ffffff;
      background-color: #3662ec;
      border-radius: 10rpx;
      .blue-tag {
        position: absolute;
        bottom: -10rpx; /* 调整尖角的位置 */
        left: 14rpx; /* 调整尖角的位置 */

        border-color: transparent transparent transparent #3662ec;
        border-style: solid;
        border-width: 14rpx;
      }
    }
  }
}
</style>
