<route lang="json5" type="page">
{
  layout: 'default',
  style: {
    navigationStyle: 'custom',
    navigationBarTitleText: '填写订单信息',
  },
}
</route>
<!-- 预定-景点门票 -->
<template>
  <view class="w-full h-[100vh] bg-[#F7F7F7]">
    <fly-navbar
      title="填写订单信息"
      textColor="#fff"
      :immersiveTop="scrollTop"
      :scrollTopHandleNum="10"
    />

    <scroll-view :scroll-y="true" enable-flex class="w-full h-[100vh]" @scroll="handleScroll">
      <view
        :style="{
          paddingTop: `${safeAreaInsets?.top + 44}px`,
        }"
        class="relative z-2 box-border flex flex-col h-full"
      >
        <view :style="{ paddingTop: paddingTop }" class="box-border h-[398rpx] head-bg"></view>

        <view class="pt-[20rpx] px-[32rpx] pb-[10rpx]">
          <view class="bg-[#ffffff] rounded-[20rpx] p-[32rpx] mb-[24rpx] text-[32rpx] font-bold">
            {{ query.title || '-' }}
          </view>

          <view class="bg-[#ffffff] rounded-[20rpx] p-[32rpx] mb-[24rpx]">
            <view class="text-[28rpx] font-bold mb-[32rpx]">选择日期</view>
            <view class="flex justify-between">
              <view
                v-for="(dateItem, dateIndex) in threeDateList"
                :key="'dateItem' + dateIndex"
                class="box-border flex flex-col justify-center items-center pos-relative w-[166rpx] h-[88rpx] border border-solid border-[#E5E5E5] rounded-[12rpx]"
                :class="
                  proxyBookingDate == dateItem.date
                    ? '!bg-[rgba(0,215,229,0.10)] !border-[#00D7E5]'
                    : ''
                "
                @tap="onDateSelect(dateItem)"
              >
                <view
                  v-if="proxyBookingDate == dateItem.date"
                  class="pos-absolute left-[-1rpx] top-[-8rpx] w-[28rpx] h-[28rpx]"
                >
                  <image
                    src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/package-select.png"
                    mode="scaleToFill"
                    class="block w-[28rpx] h-[28rpx]"
                  />
                </view>
                <view
                  class="flex lh-[32rpx] text-[22rpx]"
                  :class="
                    dateItem.status == 1 || dateItem.status == 2 ? 'text-[#999]' : 'text-[#333]'
                  "
                >
                  <view v-if="dateIndex == 0">今天</view>
                  <view v-if="dateIndex == 1">明天</view>
                  <view v-if="dateIndex == 2">周{{ parseTime(dateItem.date, '{a}') }}</view>
                  <view class="ml-1">{{ dayjs(dateItem.date).format('MM-DD') }}</view>
                </view>
                <template v-if="dateItem.status == 1">
                  <!-- 不可约 -->
                  <view class="h-[36rpx] lh-[48rpx] text-[#999] text-[22rpx]">不可约</view>
                </template>
                <template v-if="dateItem.status == 2 || dateItem.status == 3">
                  <!-- 已约满、余为紧张 -->
                  <view class="h-[36rpx] lh-[48rpx] text-[#F05656] text-[22rpx]">
                    {{ `${dateItem.status == 2 ? '已约满' : '余为紧张'}` }}
                  </view>
                </template>
                <template v-if="dateItem.status == 4">
                  <!-- 充足 -->
                  <view class="flex items-baseline h-[36rpx] text-[#FF7F36]">
                    <view class="text-[22rpx]">￥</view>
                    <view class="mr-1 font-bold text-[34rpx]">{{ dateItem.price }}</view>
                    <view class="text-[22rpx]">起</view>
                  </view>
                </template>
              </view>
              <wd-calendar
                type="date"
                v-model="calendarVal"
                use-default-slot
                :min-date="dayjs().valueOf()"
                :max-date="dayjs().add(59, 'day').valueOf()"
                :formatter="formatter"
                @confirm="handleConfirm"
              >
                <view
                  class="box-border flex items-center h-[88rpx] pl-[20rpx] border border-solid border-[#E5E5E5] rounded-[12rpx]"
                >
                  <view class="lh-[32rpx] text-[22rpx]">
                    更多
                    <br />
                    日期
                  </view>
                  <wd-icon name="arrow-right" size="32rpx" color="#B2B2B2"></wd-icon>
                </view>
              </wd-calendar>
            </view>
          </view>

          <view class="bg-[#ffffff] rounded-[20rpx] py-[24rpx] px-[32rpx] mb-[24rpx]">
            <view class="flex items-center justify-between mb-[24rpx]">
              <view class="text-[#333333] text-[26rpx] font-bold">价格</view>
              <view>
                <text class="text-[#FF7F36] text-[28rpx] font-bold relative top-[-1rpx]">￥</text>
                <text class="pl-[8rpx] pr-[4rpx] text-[#FF7F36] text-[56rpx] font-bold">
                  {{ typeof ticketPrice === 'number' ? ticketPrice : '-' }}
                </text>
                <text class="text-[#666666] text-[24rpx] fw-500 relative top-[-2rpx]">/次</text>
              </view>
            </view>

            <view class="flex items-center justify-between mb-[24rpx]">
              <view>
                <text class="font-bold text-[#333333] text-[26rpx] pr-[8rpx]">购买人数</text>
                <text class="text-[#666666] text-[22rpx]">(限购5份)</text>
              </view>
              <wd-input-number
                :style="{ '--wot-input-number-height': '30px' }"
                v-model="buyQuantity"
                :min="1"
                :max="5"
              />
            </view>

            <!-- <view class="text-[#666666] text-[22rpx] mb-[12rpx]">
              年龄18周岁(含)~60周岁(不含)...
              <wd-icon
                @click="openTargetAudienceDesc"
                name="help-circle"
                size="14px"
                custom-class="ml-[8rpx]"
              ></wd-icon>
            </view> -->
            <!-- 购买须知 -->
            <!-- <view class="flex items-center mb-[12rpx]">
              <template v-if="query?.tags && JSON.parse(query.tags)?.length > 0">
                <text
                  v-for="(tagItem, tagIndex) in JSON.parse(query.tags)"
                  :key="'tag' + tagIndex"
                  class="text-[22rpx] text-[#666] mr-[16rpx]"
                  :class="tagIndex != JSON.parse(query.tags).length - 1 ? 'show-divider' : ''"
                >
                  {{ tagItem }}
                </text>
              </template>
              <view
                class="text-[#FF5D15] text-[22rpx] flex items-center"
                @click="openPurchaseNotes"
              >
                <view class="mr-8rpx">购买须知</view>
                <wd-icon name="arrow-right" size="14rpx" color="#FF5D15"></wd-icon>
              </view>
            </view> -->
            <!-- <view class="text-[22rpx] mb-[12rpx]">所选出行日期在09月27日23:39可免费退订</view>
              <view class="text-[#999999] text-[22rpx] mb-[12rpx]">
                同一出行人手机号在选择的使用日期起30天内限购10份
              </view> -->
          </view>

          <view class="bg-[#ffffff] rounded-[20rpx] pt-[32rpx] px-[32rpx] mb-[24rpx]">
            <view class="flex items-center justify-between mb-[24rpx]">
              <view class="flex items-center text-[#333333] text-[32rpx] font-bold">
                <text>需填</text>
                <text class="text-[#F05656] px-[16rpx]">{{ buyQuantity }}</text>
                <text>位出行人</text>
              </view>
            </view>
            <view class="text-[#666666] text-[22rpx] mb-[40rpx]">
              以下信息用于购买门票，为保证顺利入园，请确保出行人信息与 证件号一致
            </view>

            <wd-badge :modelValue="travelersNum">
              <wd-button
                @click="handleAddPerson"
                custom-class="!h-[88rpx] !text-[#00D7E5] !border-[#E3E5EB] !mb-[32rpx] !rounded-[12rpx]"
                custom-style="width: calc(100vw - 128rpx) !important"
                size="large"
                plain
              >
                {{ buyQuantity > 0 ? '选择出行人' : '添加出行人' }}
              </wd-button>
            </wd-badge>

            <view v-if="selectedTravelersList?.length > 0" class="overflow-hidden">
              <view
                v-for="(item, index) in selectedTravelersList"
                :key="item.travelerId"
                class="flex mb-[32rpx]"
              >
                <wd-icon
                  name="close-circle"
                  color="#ACACAC"
                  size="28rpx"
                  custom-class="mt-[4rpx]"
                  @click="handleDeletePerson(index)"
                ></wd-icon>
                <text class="text-[#666666] text-[26rpx] pl-[6rpx] pr-[52rpx]">
                  出行人{{ index + 1 }}
                </text>
                <view class="flex flex-col">
                  <view class="text-[#333333] text-[26rpx] mb-[16rpx] font-bold">
                    <text class="pr-[12rpx]">{{ item?.fullName }}</text>
                    <text>{{ item?.phone }}</text>
                  </view>
                  <view
                    v-if="item?.certificateNumber"
                    class="text-[#333333] text-[26rpx] font-bold"
                  >
                    身份证：{{ item?.certificateNumber }}
                  </view>
                  <view v-else class="text-[#F05656] text-[26rpx]">需补充出行人证件号码信息</view>
                </view>
                <image
                  @click="handleEditTraveler(item)"
                  src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/edit.png"
                  mode="scaleToFill"
                  class="w-[26rpx] h-[26rpx] ml-[auto] mt-[32rpx]"
                />
              </view>
            </view>
          </view>

          <view class="bg-[#ffffff] rounded-[20rpx] pt-[32rpx] pb-[32rpx] px-[32rpx] mb-[48rpx]">
            <view class="mb-[40rpx]">
              <text class="text-[#333333] text-[32rpx] font-bold pr-[8rpx]">联系人信息</text>
              <text class="text-[#666666] text-[22rpx]">(必填)</text>
            </view>
            <wd-form ref="contactsInfoForm" :model="contactsInfoModelValue">
              <view class="flex items-center justify-between mb-[32rpx] gap-x-[32rpx]">
                <wd-input
                  custom-class="!pl-0"
                  label="姓名"
                  label-width="160rpx"
                  prop="fullName"
                  clearable
                  v-model="contactsInfoModelValue.fullName"
                  placeholder="填写联系人姓名"
                  :rules="[{ required: true, message: '联系人姓名不得为空' }]"
                />

                <wd-button
                  type="info"
                  custom-class="!text-[#999999] !w-[120rpx] !min-w-[120rpx] !m-0 !bg-[#F7F7F7]"
                  @click="() => handleAddPerson('contacts')"
                >
                  选择
                </wd-button>
              </view>

              <wd-input
                custom-class="!pl-0"
                label="手机号码"
                label-width="160rpx"
                prop="phone"
                clearable
                v-model="contactsInfoModelValue.phone"
                placeholder="用于联系与接收确认短信"
                no-border
                :rules="[
                  { required: true, validator: phoneValidator, message: '手机号码不得为空' },
                ]"
              />
              <view class="text-[#F05656] text-[22rpx]">
                如需同团出行，填写同一手机号码，系统优先保证同时出票
              </view>
            </wd-form>
          </view>
        </view>

        <view
          class="px-[32rpx] py-[12rpx] bg-[#ffffff] items-center justify-end flex gap-x-[24rpx] pos-sticky bottom-0 left-0 right-0 z-[3]"
          :style="{
            borderTop: '1rpx solid rgba(0,0,0,0.1)',
            paddingBottom: 'env(safe-area-inset-bottom)',
          }"
        >
          <view class="flex items-baseline gap-x-[8rpx] shrink-0">
            <text>合计</text>
            <view>
              <text class="text-[#FF7F36] text-[28rpx] font-bold relative top-[-1rpx]">￥</text>
              <text class="pl-[8rpx] pr-[4rpx] text-[#FF7F36] text-[56rpx] font-bold">
                {{ typeof ticketPrice === 'number' ? buyQuantity * ticketPrice : '-' }}
              </text>
            </view>
          </view>
          <wd-button custom-class="!w-[300rpx] !m-0 !bg-[#FF5D15]" size="large" @click="goPay">
            去支付
          </wd-button>
        </view>
      </view>
    </scroll-view>
  </view>

  <!-- 编辑出行人 -->
  <edit-travelers-popup
    ref="editTravelersPopupRef"
    @freshTravelers="freshTravelers"
    :editTravelersData="editTravelersData"
  ></edit-travelers-popup>
  <!-- 适用人群说明 -->
  <target-audience-desc ref="targetAudienceDescRef"></target-audience-desc>
  <!-- 购买须知 -->
  <purchase-notes ref="purchaseNotesRef"></purchase-notes>
</template>

<script lang="ts" setup>
import { parseTime } from '@/utils/index'
import { useToast, useMessage } from 'wot-design-uni'
import { isMobile } from '@/utils/validator'
import { GetTravelerList } from '@/service/travel'
import type { TravelBaseInfo } from '@/service/travel'
import { GetOrderContactInfo, ContinuePay } from '@/service/order/order'
import dayjs from 'dayjs'
import { navigateTo } from '@/utils/navigateTo'
import { DateList } from '@/service/package-select/package-select.d'
import { productDateList } from '@/service/package-select/package-select'
import { GetProductSkuId, CreateScenicTicketOrder } from '@/service/product/product'

const scrollTop = ref(0)
const message = useMessage()
const query = defineProps<{
  categoryCode?: string
  id?: string
  categoryId?: string
  title?: string
  tags?: string
}>()
const targetAudienceDescRef = ref()
const purchaseNotesRef = ref()
const ticketSkuId = ref() // 门票skuId
const forcedOrder = ref(true) // 是否检查相同信息的待付款订单
// 打开适用人群说明
const openTargetAudienceDesc = () => {
  targetAudienceDescRef.value.showPopup()
}
// 打开购买须知
const openPurchaseNotes = () => {
  purchaseNotesRef.value.showPopup()
}

// 根据商品id查询skuId, 只查第一条
const fetchProductSkuId = () => {
  if (query?.id) {
    GetProductSkuId(query?.id).then((res) => {
      ticketSkuId.value = res?.data?.id
    })
  }
}
const disabledBtn = computed(() => {
  return true
})

// ----------------------------------------------------------------
const calendarVal = ref<number | null>(null)
const dateList = ref<DateList[]>([]) // 日历时间的数据列表
const todayDate = ref(dayjs().format('YYYY-MM-DD')) // 今天日期
const proxyBookingDate = ref<any>() // 代订选择日期
const threeDateList = ref<DateList[]>([]) // 三天的时间列表
const ticketPrice = ref() // 门票价格
// 日期选择
const onDateSelect = (dateItem: DateList) => {
  if (
    (dateItem.status === 4 || dateItem.status === 3) &&
    dateItem.quantity != 0 &&
    proxyBookingDate.value !== dateItem.date
  ) {
    proxyBookingDate.value = dateItem.date
    ticketPrice.value = dateItem.price
  }
}

function handleConfirm({ value }) {
  proxyBookingDate.value = dayjs(value).format('YYYY-MM-DD')

  const allDateArr = dateList.value.find((item) => item.date === proxyBookingDate.value)
  ticketPrice.value = allDateArr?.price
  const threeDateArr = threeDateList.value.map((item) => {
    return item.date
  })

  if (!threeDateArr.includes(proxyBookingDate.value)) {
    if (allDateArr) {
      // 将选中的日期替换掉原来的第三个子项的日期
      threeDateList.value[2] = allDateArr
    }
  }
}
const formatter = (day) => {
  const time = dayjs(day.date).format('YYYY-MM-DD')

  if (time === todayDate.value) {
    day.topInfo = '今天'
  }
  dateList.value.forEach((dateListItem) => {
    const dataListItemTime = dayjs(dateListItem.date).format('YYYY-MM-DD')
    if (dataListItemTime === time) {
      if (dateListItem.status === 1) {
        // 不可约
        day.bottomInfo = '不可约'
        day.bottomColor = '#CACACA'
        day.disabled = true
      } else if (dateListItem.status === 2) {
        // 已约满
        day.bottomInfo = '已约满'
        day.bottomColor = '#F05656'
        day.disabled = true
      } else if (dateListItem.status === 3) {
        // 余为紧张
        day.bottomInfo = '余为紧张'
        day.bottomColor = '#F05656'
      } else if (dateListItem.status === 4) {
        // 充足
        day.bottomInfo = `￥${dateListItem.price}`
        day.bottomColor = '#666'
      }
    }
  })

  return day
}

// 获取日期列表
const getDateList = () => {
  productDateList({
    id: query?.id,
    categoryId: query?.categoryId,
    beginDate: todayDate.value,
    endDate: dayjs(todayDate.value).add(59, 'day').format('YYYY-MM-DD'),
    categoryCode: query.categoryCode || 'SCENIC_TICKET',
  }).then((res) => {
    dateList.value = res?.rows || []
    threeDateList.value = res?.rows.slice(0, 3) || []
    threeDateList.value.forEach((dateItem) => {
      if ((dateItem.status === 4 || dateItem.status === 3) && !proxyBookingDate.value) {
        // 展示的日期三天日期如果是可选的日期，并且没有选择日期，默认选中第一个可选择的日期
        proxyBookingDate.value = dayjs(dateItem.date).format('YYYY-MM-DD')
        ticketPrice.value = dateItem.price
      }
    })
  })
}

// ----------------------------------------------------------------

const contactsInfoForm = ref()
const { safeAreaInsets } = uni.getWindowInfo() // 获取手机安全区域
const editTravelersPopupRef = ref() // 编辑出行人弹窗
const contactsInfoModelValue = ref<{ fullName: string; phone: string }>({ fullName: '', phone: '' }) // 联系人信息model
const buyQuantity = ref<number>(1) // 购买人数
const travelersNum = ref<number>() // 出行人列表总人数
const selectedTravelersList = ref<TravelBaseInfo[]>([]) // 已缓存的已选出行人列表
const selectedContactsInfo = ref<TravelBaseInfo & { isModified: boolean }>() // 已缓存的已选联系人信息 并且 判断有没修改过
const editTravelersData = ref<TravelBaseInfo>() // 编辑出行人id
const toast = useToast()
const paddingTop = ref('')

// 出行人数
const fetchTravelerList = () => {
  GetTravelerList().then((res) => {
    travelersNum.value = res.total
  })
}
// 添加出行人
const handleAddPerson = (type?: string) => {
  navigateTo('/pages-sub/select-travelers/index', {
    travelersNum: type === 'contacts' ? '1' : buyQuantity.value,
    ...(type === 'contacts' ? { type: 'contacts' } : {}),
  })
}
// 删除出行人
const handleDeletePerson = (index: number) => {
  selectedTravelersList.value.splice(index, 1)
  saveSelectTravelersStorage()
}

const saveSelectTravelersStorage = () => {
  if (selectedTravelersList.value?.length > 0) {
    uni.setStorageSync('selectTravelers', JSON.stringify(selectedTravelersList.value))
  } else {
    uni.removeStorageSync('selectTravelers')
  }
}

const saveSelectContactsInfoStorage = () => {
  if (Object.keys(selectedContactsInfo.value).length > 0) {
    uni.setStorageSync('selectContactsInfo', JSON.stringify(selectedContactsInfo.value))
  } else {
    uni.removeStorageSync('selectContactsInfo')
  }
}

// 去提交
const goPay = () => {
  contactsInfoForm.value
    .validate()
    .then(({ valid, errors }) => {
      // 校验：联系人信息，出行人
      if (!valid) return
      if (selectedTravelersList.value?.length < buyQuantity.value) {
        toast.show(`需填写${buyQuantity.value}位出行人信息`)
        return
      }
      let certificateNumberAllFill = true // 判断证件号是否都填写
      selectedTravelersList.value.forEach((item) => {
        if (!item.certificateNumber) {
          certificateNumberAllFill = false
        }
      })
      if (!certificateNumberAllFill) {
        toast.show('需补充出行人证件号码信息')
        return
      }

      if (!proxyBookingDate.value) {
        toast.show('请选择日期')
        return
      }

      const submitParams = {
        skuId: ticketSkuId.value,
        buyQuantity: buyQuantity.value,
        travelDate: proxyBookingDate.value,
        contact: {
          fullName: contactsInfoModelValue.value.fullName,
          phone: contactsInfoModelValue.value.phone,
        },
        travelersList: selectedTravelersList.value,
        forced: forcedOrder.value,
      }
      CreateScenicTicketOrder(submitParams).then((res) => {
        const { oldOrderId, orderId } = res?.data || {}
        if (oldOrderId) {
          // 有相同的订单
          message
            .confirm({
              msg: '发现您有一个相同的待付款订单，重复下单可能享受不了最低价格',
              confirmButtonText: '继续提交',
              cancelButtonText: '查看订单',
            })
            .then(() => {
              // 点击了确定按钮 继续提交
              forcedOrder.value = false
              goPay()
            })
            .catch(() => {
              // 点击了取消按钮 查看订单
              navigateTo('/pages-sub/my-order/index', { type: 1 })
              // navigateTo('/pages/order-details-landmark-ticket/index', { orderId: oldOrderId })
            })
        } else {
          onPay(orderId)
        }
      })
    })
    .catch((error) => {
      console.log(error, 'error')
    })
}

// 去支付
const onPay = (orderId: string) => {
  if (!orderId) return
  ContinuePay({ orderId }).then((res) => {
    uni.requestPayment({
      ...res?.data,
      package: res?.data?.dataPackage,
      success: (res) => {
        // 清除本地出行人和联系人缓存
        uni.removeStorageSync('selectTravelers')
        uni.removeStorageSync('selectContactsInfo')
        toast.show({
          msg: '支付成功',
          opened: () => {
            uni.navigateTo({
              url: `/pages-sub/pay-result/index`,
            })
          },
        })
      },
      fail: () => {
        toast.show('支付失败')
      },
    } as any)
  })
}

// 编辑出行人
const handleEditTraveler = (item: TravelBaseInfo) => {
  editTravelersData.value = item
  editTravelersPopupRef.value?.showPopup()
}

const freshTravelers = (travelBaseInfo: TravelBaseInfo) => {
  // 查找数组中具有指定ID的对象的索引
  const index = selectedTravelersList.value.findIndex(
    (item) => item.travelerId === travelBaseInfo.travelerId,
  )
  if (index !== -1) {
    // 如果找到了，更新该对象的数据
    selectedTravelersList.value[index] = {
      ...selectedTravelersList.value[index],
      ...travelBaseInfo,
    }
  }
  //   出行人修改信息 如果和联系人选择同一个 并且联系人信息没被修改过 则更新联系人信息
  if (
    travelBaseInfo.travelerId === selectedContactsInfo.value?.travelerId &&
    !selectedContactsInfo.value?.isModified
  ) {
    selectedContactsInfo.value = {
      ...travelBaseInfo,
      isModified: false,
    }
    contactsInfoModelValue.value.fullName = travelBaseInfo.fullName
    contactsInfoModelValue.value.phone = travelBaseInfo.phone
  }
  saveSelectTravelersStorage()
}
// 手机号验证
const phoneValidator = (val) => {
  const result = isMobile(val)
  if (!result) {
    return Promise.reject(new Error('请输入正确的手机号'))
  }
  return Promise.resolve()
}

// 监听联系人信息change对象的变化 用于比对有无修改信息
watch(
  contactsInfoModelValue,
  (newModelValue, oldModelValue) => {
    if (Object.keys(newModelValue).length <= 2) return // 避免是于联系人初始化时触发
    if (
      newModelValue.phone !== selectedContactsInfo.value.phone ||
      newModelValue.fullName !== selectedContactsInfo.value.fullName
    ) {
      selectedContactsInfo.value.isModified = true
    }
    if (
      newModelValue.phone === selectedContactsInfo.value.phone &&
      newModelValue.fullName === selectedContactsInfo.value.fullName
    ) {
      selectedContactsInfo.value.isModified = false
    }
    saveSelectContactsInfoStorage()
  },
  {
    deep: true,
  },
)

const fetchContactsInfo = () => {
  GetOrderContactInfo().then((res) => {
    const { fullName, phone } = res?.data || {}
    if (fullName && phone) {
      contactsInfoModelValue.value = {
        fullName,
        phone,
      }
    }
  })
}
const handleScroll = (e) => {
  scrollTop.value = e.detail.scrollTop
}

onShow(() => {
  paddingTop.value = safeAreaInsets.top + 'px'
  // fetchTravelerList()
  selectedTravelersList.value = uni.getStorageSync('selectTravelers')
    ? JSON.parse(uni.getStorageSync('selectTravelers'))
    : []
  selectedContactsInfo.value = uni.getStorageSync('selectContactsInfo')
    ? JSON.parse(uni.getStorageSync('selectContactsInfo'))
    : {}
  if (Object.keys(selectedContactsInfo.value).length === 0) {
    // 没有选择过联系人信息 则 获取上次联系人信息
    fetchContactsInfo()
  } else {
    contactsInfoModelValue.value.fullName = selectedContactsInfo.value.fullName
    contactsInfoModelValue.value.phone = selectedContactsInfo.value.phone
  }
})

onLoad(() => {
  uni.removeStorageSync('selectTravelers')
  uni.removeStorageSync('selectContactsInfo')
  fetchProductSkuId()
  getDateList()
})
</script>

<style lang="scss" scoped>
.head-bg {
  position: absolute;
  top: 0;
  right: 0;
  left: 0;
  z-index: -1;
  background: linear-gradient(180deg, #00d7e5 0%, #f8f8fa 100%);
}
:deep(.wd-input-number__action) {
  width: 56rpx !important;
  height: 60rpx !important;
}

:deep(.wd-input-number__input) {
  height: 60rpx !important;
  font-size: 28rpx !important;
  font-weight: bold !important;
}
:deep(.wd-input__placeholder) {
  color: #999999 !important;
}

.show-divider {
  position: relative;
  display: inline-block;
  padding-right: 16rpx;
  &::after {
    position: absolute;
    top: 27%;
    right: 0;
    width: 1px;
    height: 46%;
    content: '';
    background: #e5e5e5;
  }
}
</style>
