<template>
  <view
    @click="goToSelectDate"
    class="flex justify-between items-center"
    v-if="props.type === 'cell'"
  >
    <view class="flex items-start flex-col">
      <view class="text-[#999A9F] text-[24rpx]">入住</view>

      <view class="flex items-baseline">
        <text class="text-[44rpx]">{{ startMM }}</text>
        <text class="text-[30rpx] mx-1">月</text>
        <text class="text-[44rpx]">{{ startDD }}</text>
        <text class="text-[30rpx] ml-1">日</text>
      </view>
      <!-- <text class="text-[22rpx] pl-[14rpx]">{{ startCN }}</text> -->
    </view>

    <!-- <view class="total-wrap"> -->

    <view
      class="bg-[#F3F4F8] flex justify-center w-[104rpx] text-[22rpx] h-[36rpx] rounded-[10rpx]"
    >
      共{{ cacheDayNum }}晚
    </view>

    <!-- </view> -->

    <view class="flex items-start flex-col">
      <view class="text-[#999A9F] text-[24rpx]">离店</view>

      <view class="flex items-baseline">
        <text class="text-[44rpx]">{{ endMM }}</text>
        <text class="text-[30rpx] mx-1">月</text>
        <text class="text-[44rpx]">{{ endDD }}</text>
        <text class="text-[30rpx] ml-1">日</text>
      </view>
      <!-- <text class="text-[22rpx] pl-[14rpx]">{{ endCN }}</text> -->
    </view>
  </view>

  <view class="px-[26rpx]" v-if="props.type === 'col'" @click="goToSelectDate">
    <view class="flex items-center">
      <text class="text-[#9E9E9E] text-[22rpx] lh-[32rpx] mr-[10rpx]">住</text>
      <text class="text-[#2F2F2F] text-[24rpx] lh-[32rpx] whitespace-nowrap">
        {{ startMM }}-{{ startDD }}
      </text>
    </view>
    <view class="pos-relative flex items-center pr-[24rpx]">
      <text class="text-[#9E9E9E] text-[22rpx] lh-[32rpx] mr-[10rpx]">离</text>
      <text class="text-[#2F2F2F] text-[24rpx] lh-[32rpx] whitespace-nowrap">
        {{ endMM }}-{{ endDD }}
      </text>
      <!-- 图标 -->
      <view class="pos-absolute right-0 bottom-[6rpx] w-[14rpx] h-[14rpx] r-b-icon"></view>
    </view>
  </view>

  <slot></slot>

  <wd-calendar
    ref="calendarRef"
    type="daterange"
    title="选择入住离店日期"
    v-model="dateRangeValue"
    @confirm="handleDateConfirm"
    @change="handleDateChange"
    @cancel="closeDate"
    :min-date="dayjs().valueOf()"
    :z-index="999"
    :max-range="90"
    :formatter="formatter"
    :confirmText="`确定${dayNum ? ' ' + dayNum + ' 晚' : ''}`"
  >
    <view></view>
  </wd-calendar>
  <!-- :formatter="formatter" -->
</template>

<script lang="ts" setup>
import dayjs from 'dayjs'
import { navigateTo } from '@/utils/navigateTo'
import { useSearchStore, useSysStore } from '@/store'
import { WEEK_TEXT_MAP } from '@/utils/constants'
import isToday from 'dayjs/plugin/isToday'

import calendarConverter from 'js-calendar-converter'
const festival = ref(calendarConverter.festival)
dayjs.extend(isToday)
const cacheDayNum = computed(() =>
  dayjs(useSearchStore().hotelDateRange.departureDate).diff(
    dayjs(useSearchStore().hotelDateRange.arrivalDate),
    'day',
  ),
)

const props = defineProps<{ type?: string }>()
const emit = defineEmits(['handleDateConfirm'])
const startMM = ref<string>('')
const startDD = ref<string>('')
const startCN = ref<string>('')
const endMM = ref<string>('')
const endDD = ref<string>('')
const endCN = ref<string>('')
// 日期范围选择
const calendarRef = ref()
const dateRangeValue = ref<number[]>([dayjs().valueOf(), dayjs().add(1, 'day').valueOf()])
const goToSelectDate = () => {
  // navigateTo('/pages-sub/hotel-date-select/index', {
  //   hotelId: props.hotelId,
  // })
  useSysStore().isShowTabbar = false
  calendarRef.value?.open()
  if (cacheDayNum?.value) {
    dayNum.value = cacheDayNum.value
  }
}
// const { hotelDateRange } = useSearchStore()

// const { arrivalDate, departureDate } = hotelDateRange
const handleDateConfirm = (params) => {
  const beginDate = dayjs(params?.value[0]).format('YYYY-MM-DD')
  const endDate = dayjs(params?.value[1]).format('YYYY-MM-DD')
  console.log('日期选择', beginDate, endDate)

  // const startTimeIsToday = dayjs(params?.value[0]).isToday()
  // const startTimeIsTomorrow = dayjs(dayjs(params?.value[0]).format('YYYY-MM-DD')).isSame(
  //   dayjs(dayjs().add(1, 'day').format('YYYY-MM-DD')),
  // )

  // const endTimeIsTomorrow = dayjs(dayjs(params?.value[1]).format('YYYY-MM-DD')).isSame(
  //   dayjs(dayjs().add(1, 'day').format('YYYY-MM-DD')),
  // )

  useSearchStore().hotelDateRange = {
    arrivalDate: dayjs(params?.value[0]).format('YYYY-MM-DD'),
    departureDate: dayjs(params?.value[1]).format('YYYY-MM-DD'),
  }

  useSysStore().isShowTabbar = true
  emit('handleDateConfirm')
}
const initTime = () => {
  const { arrivalDate, departureDate } = useSearchStore().hotelDateRange
  dateRangeValue.value = [dayjs(arrivalDate).valueOf(), dayjs(departureDate).valueOf()]
  const startTimeIsToday = dayjs(arrivalDate).isToday()
  const startTimeIsTomorrow = dayjs(dayjs(arrivalDate).format('YYYY-MM-DD')).isSame(
    dayjs(dayjs().add(1, 'day').format('YYYY-MM-DD')),
  )
  const endTimeIsTomorrow = dayjs(dayjs(departureDate).format('YYYY-MM-DD')).isSame(
    dayjs(dayjs().add(1, 'day').format('YYYY-MM-DD')),
  )

  startMM.value = dayjs(arrivalDate).format('MM')
  startDD.value = dayjs(arrivalDate).format('DD')
  startCN.value = startTimeIsToday
    ? '今天'
    : startTimeIsTomorrow
      ? '明天'
      : WEEK_TEXT_MAP[dayjs(arrivalDate).day()]
  endMM.value = dayjs(departureDate).format('MM')
  endDD.value = dayjs(departureDate).format('DD')
  endCN.value = endTimeIsTomorrow ? '明天' : WEEK_TEXT_MAP[dayjs(departureDate).day()]
}

onMounted(() => {})
const formatter = (day) => {
  const date = new Date(day.date)
  const now = new Date()

  const year = date.getFullYear()
  const month = date.getMonth()
  const da = date.getDate()
  const nowYear = now.getFullYear()
  const nowMonth = now.getMonth()
  const nowDa = now.getDate()

  if (year === nowYear && month === nowMonth && da === nowDa) {
    day.topInfo = '今天'
  }

  day.bottomInfo = calendarConverter.solar2lunar(year, month, da).IDayCn

  // if () {
  //   day.bottomInfo = '结束'
  // }
  if (festival.value[`${month + 1}-${da}`]) {
    day.bottomInfo = festival.value[`${month + 1}-${da}`]?.title
  }

  if (day.type === 'start') {
    day.bottomInfo = '开始'
  }

  if (day.type === 'end') {
    day.bottomInfo = '结束'
  }

  if (day.type === 'same') {
    day.bottomInfo = '开始/结束'
  }

  return day
}
const closeDate = () => {
  useSysStore().isShowTabbar = true
}

watch(
  () => [
    useSearchStore().hotelDateRange?.arrivalDate,
    useSearchStore().hotelDateRange?.departureDate,
  ],
  () => {
    console.log('监听到了')

    initTime()
  },
  {
    deep: true,
    immediate: true,
  },
)
const dayNum = ref(0)
const handleDateChange = (day: any) => {
  console.log('valuevalue', day.value)
  if (day.value[0] && day.value[1]) {
    dayNum.value = dayjs(day.value[1]).diff(dayjs(day.value[0]).startOf('day'), 'day')

    // console.log('dayNum.value', dayNum.value)
  } else {
    dayNum.value = 0
  }
}
defineExpose({
  goToSelectDate,
})
</script>

<style lang="scss" scoped>
.bg-linear-gradient {
  background: linear-gradient(180deg, #ffffff 0%, #f8f8f8 100%);
}
.total-wrap {
  display: flex;
  align-items: center;
  .total-wrap__text {
    padding: 4rpx 16rpx;
    font-size: 24rpx;
    border: 2rpx solid #333333;
    border-radius: 40rpx;
  }
  .total-wrap__line {
    width: 10rpx;
    height: 2rpx;
    background-color: #333333;
  }
}

.r-b-icon {
  background: url('https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/arrow-right-bottom.png')
    0 0 no-repeat;
  background-size: contain;
}
</style>
