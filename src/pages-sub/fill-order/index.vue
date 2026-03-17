<route lang="json5" type="page">
{
  layout: 'default',
  style: {
    navigationStyle: 'custom',
    navigationBarTitleText: '填写订单信息',
  },
}
</route>

<template>
  <view class="w-full h-[100vh] bg-[#F7F7F7]">
    <fly-navbar
      title="填写订单信息"
      textColor="#fff"
      linearGradient="linear-gradient(180deg, #5bb4e8 0%, #86D3F0 100%)"
    />
    <view :style="{ paddingTop: paddingTop }" class="h-[345rpx] pb-[20rpx] head-bg"></view>
    <scroll-view
      :scroll-y="true"
      enable-flex
      class="bg-[transparent] w-full flex flex-col justify-between fixed left-0 right-0"
      :style="{
        height: `calc( 100vh - ${safeAreaInsets?.top + 44}px)`,
        top: `${safeAreaInsets?.top + 44}px`,
      }"
    >
      <view class="pt-[20rpx] px-[32rpx] pb-[10rpx]">
        <view class="bg-[#ffffff] rounded-[20rpx] py-[24rpx] px-[32rpx] mb-[24rpx]">
          <view class="ellipsis-2 text-[#333333] text-[32rpx] font-bold mb-[20rpx]">
            {{ productDetail?.name }}
          </view>
          <template
            v-if="
              !(
                packageInfo?.explanationType == 'TALK_PHONE' &&
                packageInfo?.reservationType == 'SELF'
              )
            "
          >
            <view class="text-[#666666] text-[22rpx] mb-[20rpx]">
              出行日期：{{ packageInfo?.date }}
              {{ ' ' + WEEK_TEXT_MAP[dayjs(packageInfo?.date).day()] }}
            </view>
            <view class="flex items-center justify-between" v-if="packageInfo?.teacher?.name">
              <view
                v-if="
                  !(
                    packageInfo?.explanationType == 'TALK_PHONE' &&
                    packageInfo?.reservationType == 'ENTRUST'
                  )
                "
                class="flex-1 text-[#666666] text-[22rpx]"
              >
                讲师级别：{{ packageInfo?.teacher?.name }}
              </view>
              <view class="flex-1 text-[#666666] text-[22rpx]">
                场次：{{ packageInfo?.seasion?.name }}
              </view>
            </view>
          </template>
        </view>

        <view class="bg-[#ffffff] rounded-[20rpx] py-[24rpx] px-[32rpx] mb-[24rpx]">
          <view class="flex items-center justify-between mb-[24rpx]">
            <view class="text-[#333333] text-[26rpx] font-bold">价格</view>
            <view>
              <text class="text-[#FF7F36] text-[28rpx] font-bold relative top-[-1rpx]">￥</text>
              <text class="pl-[8rpx] pr-[4rpx] text-[#FF7F36] text-[56rpx] font-bold">
                {{
                  typeof packageInfo?.price === 'number'
                    ? packageInfo?.price.toFixed(2)
                    : `${packageInfo?.price ?? ''}`
                }}
              </text>
              <text class="text-[#666666] text-[24rpx] fw-500 relative top-[-2rpx]">/位</text>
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
        </view>

        <view class="bg-[#ffffff] rounded-[20rpx] pt-[24rpx] px-[32rpx] mb-[24rpx]">
          <view class="flex items-center justify-between mb-[24rpx]">
            <view class="flex items-center text-[#333333] text-[32rpx] font-bold">
              <text>需填</text>
              <text class="text-[#F05656] px-[16rpx]">{{ buyQuantity }}</text>
              <text>位出行人</text>
            </view>
            <view class="text-[#576B95] flex items-center text-[26rpx]" @click="openRulesPopup">
              <text>取消订单政策</text>
              <wd-icon name="arrow-right" size="26rpx"></wd-icon>
            </view>
          </view>
          <view class="text-[#666666] text-[22rpx] mb-[40rpx]">
            以下信息用于购买门票，为保证顺利入园，请确保出行人信息与 证件号一致
          </view>

          <wd-badge :modelValue="travelersNum">
            <wd-button
              @click="handleAddPerson"
              custom-class="!text-[#5BB4E8] !border-[#E3E5EB] !mb-[32rpx]"
              custom-style="width: calc(100vw - 128rpx) !important"
              size="large"
              plain
              hairline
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
                <view v-if="item?.certificateNumber" class="text-[#333333] text-[26rpx] font-bold">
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

        <view class="bg-[#ffffff] rounded-[20rpx] pt-[24rpx] pb-[32rpx] px-[32rpx] mb-[24rpx]">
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
              :rules="[{ required: true, validator: phoneValidator, message: '手机号码不得为空' }]"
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
              {{ buyQuantity * packageInfo?.price }}
            </text>
          </view>
        </view>
        <wd-button custom-class="!w-[300rpx] !m-0" size="large" @click="goPay">去支付</wd-button>
      </view>
    </scroll-view>
  </view>
  <!-- 退改规则 -->
  <refund-modify-rules-popup ref="refundRulesPopupRef"></refund-modify-rules-popup>
  <!-- 编辑出行人 -->
  <edit-travelers-popup
    ref="editTravelersPopupRef"
    @freshTravelers="freshTravelers"
    :editTravelersData="editTravelersData"
  ></edit-travelers-popup>
</template>

<script lang="ts" setup>
import { useToast, useMessage } from 'wot-design-uni'
import { isMobile } from '@/utils/validator'
import { GetTravelerList } from '@/service/travel'
import type { TravelBaseInfo } from '@/service/travel'
import {
  GetOrderContactInfo,
  CreateTeacherOrder,
  CreatePhoneOrder,
  ContinuePay,
} from '@/service/order/order'
import { useBookInfo, useUserStore } from '@/store'
import dayjs from 'dayjs'
import { WEEK_TEXT_MAP } from '@/utils/common'
import { navigateTo } from '@/utils/navigateTo'
const message = useMessage()
const { packageInfo, productDetail } = useBookInfo()
const forcedOrder = ref(true) // 是否检查相同信息的待付款订单
const contactsInfoForm = ref()
const { safeAreaInsets } = uni.getWindowInfo() // 获取手机安全区域
const refundRulesPopupRef = ref() // 取消订单政策弹窗
const editTravelersPopupRef = ref() // 编辑出行人弹窗
const contactsInfoModelValue = ref<{ fullName: string; phone: string }>({ fullName: '', phone: '' }) // 联系人信息model
const buyQuantity = ref<number>(1) // 购买人数
const travelersNum = ref<number>() // 出行人列表总人数
const selectedTravelersList = ref<TravelBaseInfo[]>([]) // 已缓存的已选出行人列表
const selectedContactsInfo = ref<TravelBaseInfo & { isModified: boolean }>() // 已缓存的已选联系人信息 并且 判断有没修改过
const editTravelersData = ref<TravelBaseInfo>() // 编辑出行人id
const toast = useToast()
const paddingTop = ref('')

// 打开取消订单政策弹窗
const openRulesPopup = () => {
  refundRulesPopupRef.value?.showPopup()
}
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

// 去支付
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
      const createParams = {
        buyQuantity: buyQuantity.value.toString(),
        contact: {
          fullName: contactsInfoModelValue.value.fullName,
          phone: contactsInfoModelValue.value.phone,
        },
        reservationType: packageInfo?.reservationType,
        skuId: packageInfo?.skuId,
        travelDate: packageInfo?.date,
        travelersList: selectedTravelersList.value,
        forced: forcedOrder.value,
        ticketSkuId: packageInfo?.ticketSkuId,
      }

      const createFunc =
        packageInfo?.explanationType === 'TALK_MANUAL' ? CreateTeacherOrder : CreatePhoneOrder

      createFunc(createParams).then((res) => {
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

// 去支付
const onPay = (orderId: string) => {
  if (!orderId) return
  // 如果是讲解 跳到h5

  if (packageInfo?.explanationType !== 'TALK_MANUAL') {
    navigateTo('/pages-sub/pay/index', {
      webUrl: `https://drawing-map.hitrips.cn/#/pages/pay/index?token=${useUserStore()?.userInfo?.token}&orderId=${orderId}`,
    })
  } else {
    ContinuePay({ orderId }).then((res) => {
      uni.requestPayment({
        ...res?.data,
        package: res?.data?.dataPackage,
        success: () => {
          // 清除本地出行人和联系人缓存
          uni.removeStorageSync('selectTravelers')
          uni.removeStorageSync('selectContactsInfo')
          toast.show({
            msg: '支付成功',
            opened: () => {
              uni.navigateTo({
                url: `/pages-sub/pay-result/index?isProxyBooking=${res.data.isProxyBooking}`,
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
}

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
</script>

<style lang="scss" scoped>
.head-bg {
  position: fixed;
  top: 0;
  right: 0;
  left: 0;
  background: linear-gradient(180deg, #5bb4e8 0%, #c2fffb 81%, #f7f7f7 100%);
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
</style>
