<!--
 * @Author: Czy
 * @Date: 2025-01-09 10:28:00
 * @FilePath: /museum-wechat/src/components/refund-rules-popup/refund-rules-popup.vue
 *  
-->
<template>
  <view class="text-[#FF5D15] text-[22rpx]" @click="openPop">
    退改须知

    <wd-icon name="arrow-right" size="22rpx" color="#FF5D15"></wd-icon>
  </view>
  <wd-popup v-model="showPop" custom-style="border-radius:32rpx" position="bottom">
    <view class="pop-bg rounded-[24rpx 24rpx 0 0] p-[30rpx] min-h-[448rpx] max-h-[80vh]">
      <view class="w-full flex justify-between items-center mb-[50rpx]">
        <view></view>
        <text class="text-[36rpx] ellipsis">退改规则退改规则</text>
        <wd-icon name="close-outline" size="22px" color="#CED5D8"></wd-icon>
      </view>
      <view class="text-[32rpx] lh-[46rpx] relative">
        退改规则

        <view
          class="w-[128rpx] h-[20rpx] absolute bottom-[0rpx] left-[2rpx] rounded-[6rpx]"
          style="background: linear-gradient(270deg, #19d4e0 0%, rgba(255, 255, 255, 0) 100%)"
        ></view>
      </view>
      <template v-if="false">
        <view class="text-[28rpx] lh-[42rpx] mt-[28rpx] flex items-center">
          <image
            src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/exclamatory-mark.png"
            mode="scaleToFill"
            class="w-[24rpx] h-[24rpx] mr-[4rpx]"
          />
          有条件退
        </view>
        <image
          src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/refuse-rules.svg"
          mode="scaleToFill"
          class="w-[full] h-[525rpx]"
        />
        <view class="text-[24rpx] text-[#767675] lh-[36rpx]">
          1.如使用优惠，则损失费用按照优惠前金额的比例收取，最高不超过实付金额。
          <br />
          2.产品不支持部分退
        </view>
      </template>

      <template v-else>
        <view class="text-[32rpx] lh-[42rpx] mt-[28rpx] flex items-center mb-[-30rpx]">
          <image
            src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/wyt-recommend.png"
            mode="scaleToFill"
            class="w-[40rpx] h-[40rpx] mr-[4rpx]"
          />
          无忧退
        </view>
        <view class="rounded-[24rpx] mt-[46rpx]" style="border: 1rpx solid #d8d8d8">
          <view
            class="mx-[24rpx] w-auto text-[24rpx] py-[32rpx]"
            v-for="(item, index) in withdraw"
            :key="index"
            :style="{
              'border-bottom': index != withdraw.length ? '1rpx solid #d8d8d8' : '',
            }"
          >
            <view class="flex items-center">
              <wd-icon name="check-circle-filled" size="28rpx" color="#00D7E5"></wd-icon>
              <view class="ml-[6rpx]">{{ item.title }}</view>
            </view>
            <view class="text-[#767675] text-[24rpx] lh-[34rpx] mt-[16rpx]">
              <wd-collapse
                use-more-slot
                :viewmore="item?.content?.length > 126"
                :line-num="6"
                v-model="item.show"
              >
                {{ item.content }}
                <template #more>
                  <view
                    class="text-[#00D7E5] mx-1 flex-1 w-[600rpx] text-right lh-[34rpx] text-[24rpx]"
                  >
                    {{ item.show ? '收起' : '展开' }}
                  </view>
                </template>
              </wd-collapse>
            </view>
          </view>
        </view>
      </template>

      <!-- 预定说明 -->
      <view class="rounded-[24rpx] mt-[46rpx]" style="border: 1rpx solid #d8d8d8">
        <view class="bg-[#F8F8FA] px-[24rpx] py-[32rpx]" style="border-bottom: 1rpx solid #d8d8d8">
          预定说明
        </view>
        <view
          class="mx-[24rpx] w-auto text-[24rpx] py-[32rpx]"
          v-for="(item, index) in bookingInstructions"
          :key="index"
          :style="{
            'border-bottom': index != bookingInstructions.length ? '1rpx solid #d8d8d8' : '',
          }"
        >
          <view class="flex items-center">
            <wd-icon name="check-circle-filled" size="28rpx" color="#00D7E5"></wd-icon>
            <view class="ml-[6rpx]">{{ item.title }}</view>
          </view>
          <view class="text-[#767675] text-[24rpx] lh-[34rpx] mt-[16rpx]">
            <wd-collapse
              use-more-slot
              :viewmore="item?.content?.length > 126"
              :line-num="6"
              v-model="item.show"
            >
              {{ item.content }}
              <template #more>
                <view
                  class="text-[#00D7E5] mx-1 flex-1 w-[600rpx] text-right lh-[34rpx] text-[24rpx]"
                >
                  {{ item.show ? '收起' : '展开' }}
                </view>
              </template>
            </wd-collapse>
          </view>
        </view>
      </view>

      <!-- 费用说明 -->
      <view class="rounded-[24rpx] mt-[46rpx]" style="border: 1rpx solid #d8d8d8">
        <view class="bg-[#F8F8FA] px-[24rpx] py-[32rpx]" style="border-bottom: 1rpx solid #d8d8d8">
          费用说明
        </view>
        <view
          class="mx-[24rpx] w-auto text-[24rpx] py-[32rpx]"
          v-for="(item, index) in costDescription"
          :key="index"
          :style="{
            'border-bottom': index != costDescription.length ? '1rpx solid #d8d8d8' : '',
          }"
        >
          <view class="flex items-center">
            <wd-icon name="check-circle-filled" size="28rpx" color="#00D7E5"></wd-icon>
            <view class="ml-[6rpx]">{{ item.title }}</view>
          </view>
          <view class="text-[#767675] text-[24rpx] lh-[34rpx] mt-[16rpx]">
            <wd-collapse
              use-more-slot
              :viewmore="item?.content?.length > 126"
              :line-num="6"
              v-model="item.show"
            >
              {{ item.content }}
              <template #more>
                <view
                  class="text-[#00D7E5] mx-1 flex-1 w-[600rpx] text-right lh-[34rpx] text-[24rpx]"
                >
                  {{ item.show ? '收起' : '展开' }}
                </view>
              </template>
            </wd-collapse>
          </view>
        </view>
      </view>

      <!-- 使用说明 -->
      <view class="rounded-[24rpx] mt-[46rpx]" style="border: 1rpx solid #d8d8d8">
        <view class="bg-[#F8F8FA] px-[24rpx] py-[32rpx]" style="border-bottom: 1rpx solid #d8d8d8">
          使用说明
        </view>
        <view
          class="mx-[24rpx] w-auto text-[24rpx] py-[32rpx]"
          v-for="(item, index) in instructions"
          :key="index"
          :style="{
            'border-bottom': index != instructions.length ? '1rpx solid #d8d8d8' : '',
          }"
        >
          <view class="flex items-center">
            <wd-icon name="check-circle-filled" size="28rpx" color="#00D7E5"></wd-icon>
            <view class="ml-[6rpx]">{{ item.title }}</view>
          </view>
          <view class="text-[#767675] text-[24rpx] lh-[34rpx] mt-[16rpx]">
            <wd-collapse
              use-more-slot
              :viewmore="item?.content?.length > 126"
              :line-num="6"
              v-model="item.show"
            >
              {{ item.content }}
              <template #more>
                <view
                  class="text-[#00D7E5] mx-1 flex-1 w-[600rpx] text-right lh-[34rpx] text-[24rpx]"
                >
                  {{ item.show ? '收起' : '展开' }}
                </view>
              </template>
            </wd-collapse>
          </view>
        </view>
      </view>

      <!-- 其他说明 -->
      <view class="rounded-[24rpx] mt-[46rpx]" style="border: 1rpx solid #d8d8d8">
        <view class="bg-[#F8F8FA] px-[24rpx] py-[32rpx]" style="border-bottom: 1rpx solid #d8d8d8">
          其他说明
        </view>
        <view
          class="mx-[24rpx] w-auto text-[24rpx] py-[32rpx]"
          v-for="(item, index) in otherInstructions"
          :key="index"
          :style="{
            'border-bottom': index != otherInstructions.length ? '1rpx solid #d8d8d8' : '',
          }"
        >
          <view class="flex items-center">
            <wd-icon name="check-circle-filled" size="28rpx" color="#00D7E5"></wd-icon>
            <view class="ml-[6rpx]">{{ item.title }}</view>
          </view>
          <view class="text-[#767675] text-[24rpx] lh-[34rpx] mt-[16rpx]">
            <wd-collapse
              use-more-slot
              :viewmore="item?.content?.length > 126"
              :line-num="6"
              v-model="item.show"
            >
              {{ item.content }}
              <template #more>
                <view
                  class="text-[#00D7E5] mx-1 flex-1 w-[600rpx] text-right lh-[34rpx] text-[24rpx]"
                >
                  {{ item.show ? '收起' : '展开' }}
                </view>
              </template>
            </wd-collapse>
          </view>
        </view>
      </view>

      <wd-gap safe-area-bottom height="0"></wd-gap>
    </view>
  </wd-popup>
</template>

<script lang="ts" setup>
//21字一行
//随时退
const withdraw = ref([
  {
    title: '随时退',
    content: '订单未核销时可随时申请退订',
  },
  {
    title: '过期随时退',
    content:
      '使用日期后2天(节假日可能延迟)经核实未使用系统将自动为您申请退订。若订单下多个产品的过期退订时间不一致，则统一按照产品中最晚的过期退订时间进行自动退订。若订单中部分产品已使用，则剩余部分不支持过期自动退订。 收起 *如需改期，请申请退订后重新预订。',
  },
])

//预定说明
const bookingInstructions = ref([
  {
    title: '预定时间',
    content: '需要在游玩当天的18:00前预订',
  },
  {
    title: '出票速度',
    content: '平均5秒出票',
  },
  {
    title: '有效期',
    content: '游玩日期当天有效',
  },
  {
    title: '限购政策',
    content: '需要在游玩当天的18:00前预订',
  },
  {
    title: '预定时间',
    content: '需要在游玩当天的18:00前预订',
  },
  {
    title: '预定时间',
    content: '每笔订单最多购买30份，同一手机号每30天最多预订10份',
  },
])

//费用说明
const costDescription = ref([
  {
    title: '门票',
    content: '厦门园林植物园门票',
  },
  {
    title: '补充说明',
    content:
      '主要入口：虎园路西大门(包括步行通道、车行通道)、南门。其他入口:文曾路东大门、   阳台山门、万寿北山门、南山门(因厦门大学思明校区实行校园封闭管理，我园南山门无法前往厦门大学思明校区)。特别提醒:其他入口离主景区较远交通不便，步行时间较长(平均需要一个小时)，为了更便捷有效率地游览，游客出入请走虎园路25号西大门或南门 费用包含补充说明：门票仅限指定游玩日当天内有效，有效期内仅限入园1次',
  },
])

//使用说明
const instructions = ref([
  {
    title: '入园/使用地址',
    content: '四川省都江堰市',
  },
  {
    title: '补充说明',
    content:
      '06:30~17:30(10/08-04/30周--周日17:30停止入园) 06:30~18:00(05/01-10/07周--周日18:00停止入园)',
  },
])

//其他说明
const otherInstructions = ref([
  {
    title: '适用条件',
    content:
      '同一出行人手机号或联系手机号在选择的使用日期起30天内限购10份--同一出行人手机号或联系手机号在选择的使用日期起30天内限购10份',
  },
  {
    title: '使用方法',
    content: '景区内有免费的地图，如有需要可在购票入园后领取。',
  },
])

const showPop = ref(false)
const openPop = () => {
  showPop.value = true
}
</script>

<style lang="scss" scoped>
//
</style>
