<!--
 * @Author: Czy
 * @Date: 2025-01-09 18:26:44
 * @FilePath: /museum-wechat/src/pages-sub/Invoice-progress/index.vue
 *  
-->
<route lang="json5" type="page">
{
  layout: 'default',
  style: {
    navigationBarTitleText: '发票进度',
  },
}
</route>

<template>
  <view class="relative min-h-screen overflow-hidden">
    <!-- <wd-steps :active="1" dot>
      <wd-step description="注册1个账号">
        <template #title>已提交</template>

        <template #description>11-11 11:11:11</template>
      </wd-step>
      <wd-step description="登录账号并绑定手机" />
      <wd-step description="完善个人信息" />
    </wd-steps> -->
    <view class="mt-[56rpx] mb-[50rpx]">
      <uni-steps
        active-color="#00D7E5"
        deactiveColor="#767675"
        :options="[
          {
            title: '已提交',
            desc: `${invoceDetail?.createTime ? dayjs(invoceDetail?.createTime).format('MM-DD hh:mm:ss') : '-'}`,
          },
          {
            title: '发票开具中',
            desc: `${invoceDetail?.startTime ? dayjs(invoceDetail?.startTime).format('MM-DD hh:mm:ss') : '-'}`,
          },
          {
            title: setpIdx == 2 ? '发送至邮箱' : '等待发送邮箱',
            desc: `${invoceDetail?.endTime ? dayjs(invoceDetail?.endTime).format('MM-DD hh:mm:ss') : '-'}`,
          },
        ]"
        :active="setpIdx"
      ></uni-steps>
    </view>

    <view class="bg-[#fff] px-[30rpx] py-[33rpx] rounded-[24rpx] mx-[30rpx] w-auto">
      <view class="flex items-center">
        <image
          src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/kp-icon.png"
          mode="scaleToFill"
          class="w-[40rpx] h-[40rpx]"
        />
        <text class="text-[30rpx] ml-[12rpx] font-bold">开票明细</text>
      </view>
      <!-- <view
        class="flex items-center mt-[20rpx] text-[28rpx] py-[28rpx] border-[1px] border-b-solid border-[#f3f4f8]"
      >
        <view class="w-[160rpx] font-400">邮箱地址</view>
        <view class="ml-2 font-bold">116230465465@qq.com</view>
      </view> -->

      <view
        class="flex items-center mt-[20rpx] text-[28rpx] py-[28rpx] border-[1px] border-b-solid border-[#f3f4f8]"
      >
        <view class="w-[160rpx] font-400">发票类型</view>
        <view class="ml-2 font-bold">
          <!-- {{ invoceDetail?.type == 'E_COMMON_INVOCE' ? '电子普通发票（数电普票）' : '发票' }} -->
          <dict-text type="bikecat_invoce_type" :value="invoceDetail?.type" />
        </view>
      </view>

      <view
        class="flex items-center mt-[20rpx] text-[28rpx] py-[28rpx] border-[1px] border-b-solid border-[#f3f4f8]"
      >
        <view class="w-[160rpx] font-400">发票金额</view>
        <view class="ml-2 font-bold text-[#FF5D15]">￥{{ invoceDetail?.price }}</view>
      </view>

      <view
        class="flex items-center mt-[20rpx] text-[28rpx] py-[28rpx] border-[1px] border-b-solid border-[#f3f4f8]"
      >
        <view class="w-[160rpx] font-400">抬头</view>
        <view class="flex justify-between items-center border-[#F3F4F8] flex-1">
          <view>
            <view class="text-[28rpx]">{{ invoceDetail?.headerName || '-' }}</view>
            <view class="text-[#999A9F] text-[24rpx] mt-[2rpx]">
              税号：{{ invoceDetail?.taxNo || '-' }}
            </view>
            <view
              class="bg-[#F3F4F8] flex items-center justify-center rounded-[4rpx] h-[35rpx] text-[#767675] text-[22rpx]"
            >
              {{
                invoceDetail?.headerType == 'ENTERPRISE'
                  ? '企业'
                  : invoceDetail?.headerType == 'NO_ENTERPRISE'
                    ? '非企业性单位'
                    : '个人'
              }}
            </view>
          </view>

          <!-- <wd-icon name="chevron-right" size="22px" color="#999A9F"></wd-icon> -->
        </view>
      </view>

      <view
        class="flex items-center mt-[20rpx] text-[28rpx] py-[28rpx] border-[1px] border-b-solid border-[#f3f4f8]"
      >
        <view class="w-[160rpx] font-400">发票备注</view>
        <view class="ml-2 font-bold">{{ invoceDetail?.salemanRemark || '-' }}</view>
      </view>

      <view
        class="flex items-center mt-[20rpx] text-[28rpx] py-[28rpx] border-[1px] border-b-solid border-[#f3f4f8]"
      >
        <view class="w-[160rpx] font-400">开票方</view>
        <view class="ml-2 font-bold">{{ invoceDetail?.invoiceParty || '-' }}</view>
      </view>

      <view class="flex items-center mt-[20rpx] text-[28rpx] py-[28rpx]">
        <view class="w-[160rpx] font-400">发票内容</view>
        <view class="ml-2 font-bold">{{ invoceDetail?.content }}</view>
      </view>
    </view>

    <view
      class="px-[32rpx] py-[18rpx] bg-[#ffffff] absolute bottom-0 left-0 right-0 z-[3]"
      :style="{
        paddingBottom: 'env(safe-area-inset-bottom)',
      }"
      v-if="setpIdx == 2"
    >
      <wd-button custom-class="!w-full" @click="sendEmail" size="large">下载电子发票</wd-button>
    </view>
  </view>
  <!-- <wd-popup v-model="showPop" custom-style="border-radius:32rpx" position="bottom">
    <view class="pop-bg rounded-[24rpx 24rpx 0 0] p-[30rpx] h-[400rpx]">
      <view class="w-full flex justify-between items-center mb-[50rpx]">
        <view></view>
        <text class="text-[36rpx]">填写邮箱</text>
        <wd-icon
          name="close-outline"
          size="22px"
          color="#CED5D8"
          @click="showPop = false"
        ></wd-icon>
      </view>
      <view class="mt-90rpx mb-[60rpx] border-[1px] border-b-solid border-[#f3f4f8]">
        <wd-input
          label="邮箱地址"
          label-width="100px"
          prop="email"
          clearable
          v-model="email"
          placeholder="请输入邮箱"
          :rules="[{ required: true, message: '请输入邮箱' }]"
        />
      </view>
      <view
        class="px-[32rpx] py-[18rpx] z-[3]"
        :style="{
          paddingBottom: 'env(safe-area-inset-bottom)',
        }"
      >
        <wd-button custom-class="!w-full" @click="sendEmail" size="large">发送邮箱</wd-button>
      </view>
    </view>
  </wd-popup> -->
</template>

<script lang="ts" setup>
// const showPop = ref(false)
import dayjs from 'dayjs'

const setpIdx = ref(1)
const invoice = ref('')
import { downloadByUrl } from '@/utils'
import { GetInvoceDetail, OrderInvoceDTO } from '@/service/invoce/invoce'

const invoceDetail = ref<OrderInvoceDTO>()
const query = defineProps<{ orderId: string }>()

onMounted(() => {
  getInvoceDetail()
})

const getInvoceDetail = () => {
  GetInvoceDetail({
    orderId: query?.orderId,
  }).then((res) => {
    console.log('res', res)
    invoceDetail.value = res.data
    if (res.data?.status != 'COMPLETED') {
      //开票完成
      setpIdx.value = 2
      invoice.value = res.data?.files[0].url
    }
  })
}
const sendEmail = () => {
  if (!invoice.value) return
  downloadByUrl(invoice.value)

  // if (!email.value) {
  //   uni.showToast({
  //     icon: 'none',
  //     title: `请输入邮箱`,
  //   })
  //   return
  // }
  // const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  // if (!emailRegex.test(email.value)) {
  //   uni.showToast({
  //     icon: 'none',
  //     title: `请输入有效的邮箱地址`,
  //   })
  //   return
  // }
  // showPop.value = false
  // uni.showToast({
  //   icon: 'none',
  //   title: `发送成功`,
  // })
  // isDisabled.value = true
}
</script>

<style lang="scss" scoped>
//
</style>
