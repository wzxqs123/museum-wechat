<!--
 * @Author: Czy
 * @Date: 2024-09-18 15:48:42
 * @FilePath: /museum-wechat/src/pages-sub/all-qa/index.vue
 *  
-->
<route lang="json5" type="page">
{
  layout: 'default',
  style: {
    navigationBarTitleText: '嗨嗨问答',
  },
}
</route>

<template>
  <view class="min-h-screen bg-[#fff] pb-[30rpx]">
    <view class="px-[32rpx] py-[28rpx]">{{ qaDatas?.length ?? 0 }}个常见问题的解答</view>
    <!-- <qa-cell v-for="(item, idx) in qaDatas" :key="idx" :qaData="item" /> -->
    <view
      class="px-[32rpx] mx-[30rpx] w-auto py-[28rpx] bg-[#F8F8FA] rounded-[24rpx] my-3"
      v-for="(item, idx) in qaDatas"
      :key="idx"
    >
      <qa-cell :problem="item.question" :answer="item.answer" />
    </view>
  </view>
</template>

<script lang="ts" setup>
//
import { GetQaList, IQaInfo } from '@/service/order/order'
const query = defineProps<{ id: string }>()

const qaDatas = ref<IQaInfo[]>()

const getQaList = () => {
  if (!query.id) return
  GetQaList({ id: query.id, pageNum: 1, pageSize: 199 }).then((res) => {
    qaDatas.value = res.rows
  })
}

onMounted(() => {
  getQaList()
})
</script>

<style lang="scss" scoped>
//
</style>
