<!--
 * @Author: Czy
 * @Date: 2025-01-08 16:40:10
 * @FilePath: /museum-wechat/src/pages-sub/invoice/components/Invoice-header-item.vue
 *  
-->
<template>
  <view
    class="flex items-center justify-between py-[28rpx]"
    style="border-bottom: 2rpx solid #f3f4f8"
    @click="onSelect"
  >
    <view>
      <view class="flex items-center">
        {{ props.item.title ?? '-' }}
        <view
          class="bg-[#F3F4F8] ml-[10rpx] flex items-center justify-center rounded-[4rpx] w-[60rpx] h-[35rpx] text-[#767675] text-[22rpx]"
        >
          {{ props.item.type == 'qy' ? '企业' : '个人' }}
        </view>
      </view>
      <view class="text-[#999A9F] text-[24rpx] font-400" v-if="props.item.type == 'qy'">
        税号：{{ props?.item?.no ?? '-' }}
      </view>
    </view>
    <view>
      <wd-icon name="edit" size="22px"></wd-icon>
      <wd-icon
        name="check-circle-filled"
        size="22px"
        color="#00D7E5"
        custom-class="ml-[30rpx]"
        v-if="props.isCheck"
      ></wd-icon>

      <wd-icon
        name="circle1"
        v-else
        size="22px"
        color="#999A9F"
        custom-class="ml-[30rpx]"
      ></wd-icon>
    </view>
  </view>
</template>

<script lang="ts" setup>
//
const props = defineProps<{
  isCheck: boolean
  item: any
}>()

const emit = defineEmits(['onSelect'])

const onSelect = () => {
  emit('onSelect', props.item)
}
</script>

<style lang="scss" scoped>
//
</style>
