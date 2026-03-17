<route lang="json5" type="page">
{
  layout: 'default',
  style: {
    navigationBarTitleText: '出行人',
  },
}
</route>

<template>
  <z-paging ref="pagingRef">
    <template #top>
      <view
        class="bg-[#fff] mx-[32rpx] mt-[40rpx] mb-[24rpx] rounded-[20rpx] flex items-center justify-center leading-[108rpx] text-[var(--wot-color-theme)]"
        @click="handleCreate"
      >
        <wd-icon name="add" size="24rpx" custom-class="mr-12rpx"></wd-icon>
        <text class="text-[32rpx] leading-[32rpx]">添加出行人</text>
      </view>
    </template>
    <view class="px-[32rpx]">
      <scroll-view :scroll-y="true" class="h-full">
        <wd-checkbox-group
          v-model="checkboxValue"
          @change="onCheckboxChange"
          custom-class="!bg-[transparent]"
        >
          <wd-checkbox
            v-for="item in travelersList"
            :key="item.travelerId"
            :modelValue="item.travelerId"
            custom-class="!flex !items-center custom-Checkbox"
            :disabled="
              limitTravelersNum > 1 &&
              !checkboxValue.includes(item.travelerId) &&
              checkboxValue?.length >= limitTravelersNum
            "
          >
            <view class="flex items-center justify-between py-[32rpx] pr-[32rpx]">
              <view class="text-[#666666] text-[26rpx] font-medium">
                <view class="flex items-center mb-[16rpx]">
                  <view class="mr-[20rpx] text-[32rpx] font-bold text-[#1E1E1E]">
                    {{ item.fullName }}
                  </view>
                  <view>{{ item.phone }}</view>
                </view>
                <view class="flex items-center" v-if="item.identity || item.certificateNumber">
                  <view class="mr-[32rpx]" v-if="item.identity">
                    {{ IdentityNameType[item.identity] }}
                  </view>
                  <view v-if="item.certificateNumber">身份证：{{ item.certificateNumber }}</view>
                </view>
              </view>
              <image
                src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/edit.png"
                mode="scaleToFill"
                class="w-[26rpx] h-[26rpx]"
                @click.stop="handleEdit(item)"
              />
            </view>
          </wd-checkbox>
        </wd-checkbox-group>
      </scroll-view>
    </view>

    <template #bottom>
      <view
        class="w-screen bg-white px-[58rpx] py-[12rpx] box-border"
        :style="{
          paddingBottom: 'env(safe-area-inset-bottom)',
        }"
      >
        <wd-button
          :disabled="checkboxValue?.length === 0"
          block
          custom-class="!mb-[12rpx]"
          size="large"
          @click="saveSelectTravelersInfo"
        >
          确认
        </wd-button>
      </view>
    </template>
  </z-paging>
</template>

<script lang="ts" setup>
import { GetTravelerList, IdentityNameType } from '@/service/travel'
import type { TravelBaseInfo } from '@/service/travel'
import { currRoute } from '@/utils/index'
const checkboxValue = ref([])
const travelersList = ref<TravelBaseInfo[]>([])
const limitTravelersNum = ref<number>(0) // 限制选择的出行人数
const pageType = ref<string>() // 页面类型
const getList = () => {
  GetTravelerList().then((res) => {
    travelersList.value = res.rows
  })
}

const handleEdit = (item: TravelBaseInfo) => {
  uni.navigateTo({
    url: `/pages/travelers-create/index?item=${JSON.stringify(item)}`,
  })
}

const handleCreate = () => {
  uni.navigateTo({
    url: `/pages/travelers-create/index`,
  })
}

const saveSelectTravelersInfo = () => {
  const selectedTravelersInfo = travelersList.value.filter((item) =>
    checkboxValue.value.includes(item.travelerId),
  )

  if (pageType.value === 'contacts') {
    uni.setStorageSync(
      'selectContactsInfo',
      JSON.stringify({ ...selectedTravelersInfo[0], isModified: false }),
    )
  } else {
    uni.setStorageSync('selectTravelers', JSON.stringify(selectedTravelersInfo))
  }

  uni.navigateBack()
}

// checkbox change
const onCheckboxChange = ({ value }) => {
  if (limitTravelersNum.value === 1 && value.length > 0) {
    checkboxValue.value = [value.at(-1)]
  }
}
onShow(() => {
  const { query: { travelersNum, type } = {} } = currRoute()
  limitTravelersNum.value = Number(travelersNum) ?? 0
  pageType.value = type
  getList()

  // 初始化model value
  if (type === 'contacts') {
    uni.setNavigationBarTitle({
      title: '选择联系人',
    })
    const getStorageResult = uni.getStorageSync('selectContactsInfo')
      ? JSON.parse(uni.getStorageSync('selectContactsInfo'))
      : {}
    if (getStorageResult?.travelerId && !getStorageResult?.isModified) {
      checkboxValue.value = [getStorageResult?.travelerId]
    }
  } else {
    const getStorageResult = uni.getStorageSync('selectTravelers')
      ? JSON.parse(uni.getStorageSync('selectTravelers'))
      : []
    if (getStorageResult?.length) {
      checkboxValue.value = getStorageResult.map((item) => item.travelerId)
    }
  }
})
</script>

<style lang="scss" scoped>
:deep(.wd-checkbox__label) {
  flex: 1;
}
:deep(.wd-checkbox__txt) {
  width: 100%;
}
:deep(.custom-Checkbox) {
  padding-left: 26rpx;
  background-color: #fff;
  border-radius: 20rpx;
  .wd-checkbox__shape {
    border: 2rpx solid #00d7e5;
  }
  .wd-checkbox__label {
    margin-left: 24rpx;
  }
}
</style>
