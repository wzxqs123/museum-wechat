<!--
 * @Author: Czy
 * @Date: 2024-09-19 19:17:30
 * @FilePath: /museum-wechat/src/pages-sub/collection/index.vue
 *  
-->
<route lang="json5" type="page">
{
  layout: 'default',
  style: {
    navigationBarBackgroundColor: '#fff',
    navigationBarTitleText: '收藏',
  },
}
</route>

<template>
  <z-paging ref="paging" v-model="dataList" @query="queryList" safe-area-inset-bottom>
    <!-- z-paging默认铺满全屏，此时页面所有view都应放在z-paging标签内，否则会被盖住 -->
    <!-- 需要固定在页面顶部的view请通过slot="top"插入，包括自定义的导航栏 -->
    <template #top>
      <view class="flex justify-between items-center pr-[32rpx] bg-[#fff] pb-[26rpx] pt-[24rpx]">
        <view class="flex-auto flex">
          <view
            v-for="item in tabArr"
            :key="item.id"
            class="px-[32rpx]"
            :class="[{ active: item.id === tabIdx }]"
            @click="changeTabs(item.id)"
          >
            {{ item.tit }}
          </view>
        </view>
        <view
          class="grow-0 shrink-0 flex items-center text-[#2F2F2F] text-[30rpx]"
          @click="handlePatch"
        >
          <image
            src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/gl-icon.png"
            mode="scaleToFill"
            class="w-[32rpx] h-[32rpx] mr-[4rpx]"
          />
          {{ isPatch ? '取消' : '管理' }}
        </view>
      </view>
    </template>
    <view class="w-[full] pt-[20vh] flex-col flex items-center justify-center" v-if="showLoading">
      <wd-loading color="#00D7E5" />
      <view class="text-center text-[#999999] text-[24rpx] mt-[20rpx]">加载中...</view>
    </view>
    <view class="px-[32rpx]">
      <wd-checkbox-group
        v-model="checkboxValue"
        @change="onCheckboxChange"
        custom-class="!bg-[transparent]"
        v-if="isPatch"
      >
        <wd-checkbox
          v-for="item in dataList"
          :key="item.type"
          :modelValue="item.id"
          custom-class="!flex !items-center mt-[32rpx] custom-Checkbox"
        >
          <template v-if="item.type === 'HOTEL'">
            <HotelListItem :hotelItem="item?.hotel" :isEdit="true" />
          </template>
          <template v-else>
            <hot-scenic-item
              :productInfo="item?.scenic || item?.product"
              :isEdit="true"
            ></hot-scenic-item>
          </template>
        </wd-checkbox>
      </wd-checkbox-group>
      <template v-else>
        <view v-for="item in dataList" :key="item.type" class="mt-[32rpx]">
          <template v-if="item.type === 'HOTEL'">
            <HotelListItem :hotelItem="item?.hotel" :isEdit="false" />
          </template>
          <template v-else>
            <hot-scenic-item
              :productInfo="item?.scenic || item?.product"
              :isEdit="false"
            ></hot-scenic-item>
          </template>

          <!-- <HotelListItem :productInfo="item?.scenic || item?.product" /> -->
        </view>
      </template>
    </view>
    <template #bottom v-if="isPatch">
      <view
        class="h-[130rpx] flex bg-[white] items-center justify-between px-[32rpx]"
        style="box-shadow: 0rpx -3rpx 20rpx 0rpx rgba(41, 41, 41, 0.1)"
      >
        <wd-checkbox v-model="selectedAll" @change="handleAllChange">全选</wd-checkbox>
        <!-- <view class="ml-[64rpx] text-[#181818] text-[28rpx]">
            已选择{{ checkboxValue.length }}个
          </view> -->
        <view class="w-[473rpx] h-[88rpx]">
          <wd-button custom-class="!w-full !bg-[#FF5D15]" @click="handleDelete" size="large">
            删除{{ checkboxValue.length ? `(${checkboxValue.length})` : `` }}
          </wd-button>
        </view>
        <!-- <view class="text-[#1778FF] text-[28rpx]" @click="handleDelete">删除</view> -->
      </view>
    </template>
    <template #empty>
      <view class="text-center mt-[20%]">
        <image
          src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/collect-empty.png"
          mode="scaleToFill"
          class="w-[304rpx] h-[293rpx]"
        />
        <view class="text-[32rpx] text-[#999A9F] text-center mt-[30rpx]">
          还没有收藏内容，去首页看看
        </view>
      </view>
    </template>
  </z-paging>
</template>

<script lang="ts" setup>
import { ScenicCollectList, BatchCancel } from '@/service/collect/collect'
import HotelListItem from '@/pages-sub/hotel/hotel-list/components/hotel-list-item.vue'
import { useToast } from 'wot-design-uni'

const toast = useToast()
const selectedAll = ref(false)
const tabIdx = ref<string>('0')
const paging = ref(null)
const dataList = ref([])
const tabArr = ref([
  { id: '0', tit: '全部' },
  { id: '1', tit: '降价中' },
])
const showLoading = ref(false)
const checkboxValue = ref([])
const isPatch = ref(false)

const handleDelete = () => {
  if (checkboxValue.value.length === 0) return toast.show('暂无数据')
  BatchCancel({ ids: checkboxValue.value }).then((res) => {
    isPatch.value = false
    selectedAll.value = false
    checkboxValue.value = []
    paging?.value?.reload()
  })
}

const handlePatch = () => {
  if (dataList.value.length === 0) return toast.show('暂无数据')
  checkboxValue.value = []
  selectedAll.value = false
  isPatch.value = !isPatch.value
}

const handleAllChange = ({ value }) => {
  if (value) {
    checkboxValue.value = dataList.value.map((item) => item.id)
  } else {
    checkboxValue.value = []
  }
}

const onCheckboxChange = ({ value }) => {
  if (value.length === dataList.value.length) {
    selectedAll.value = true
  } else {
    selectedAll.value = false
  }
}

const changeTabs = (type: string) => {
  tabIdx.value = type
}

watch(tabIdx, () => {
  checkboxValue.value = []
  selectedAll.value = false
  paging?.value?.reload()
})
const queryList = (pageNum, pageSize) => {
  showLoading.value = true
  ScenicCollectList({
    type: tabIdx.value,
  })
    .then((res) => {
      // 将请求结果通过complete传给z-paging处理，同时也代表请求结束，这一行必须调用
      paging.value.complete(res.rows)
    })
    .catch(() => {
      // 如果请求失败写paging.value.complete(false);
      // 注意，每次都需要在catch中写这句话很麻烦，z-paging提供了方案可以全局统一处理
      // 在底层的网络请求抛出异常时，写uni.$emit('z-paging-error-emit');即可
      paging.value.complete(false)
      uni.$emit('z-paging-error-emit')
    })
    .finally(() => {
      showLoading.value = false
    })
}
onShow(() => {
  paging?.value?.reload()
})
</script>

<style lang="scss" scoped>
.active {
  position: relative;
  font-size: 30rpx;
  font-weight: bold;
  color: #333;
  &::after {
    position: absolute;
    bottom: -6rpx;
    left: 50%;
    display: block;
    width: 60rpx;
    height: 20rpx;
    content: '';
    background: linear-gradient(270deg, rgba(255, 255, 255, 0), #19d4e0 100% 0%);
    border-radius: 36rpx;
    transform: translateX(-50%);
  }
}
:deep(.custom-Checkbox) {
  .wd-checkbox__label {
    flex: 1 1 auto;
    width: 0;
  }
  .wd-checkbox__txt {
    width: 100%;
  }
}
.show-divider {
  position: relative;
  display: inline-block;
  padding-right: 16rpx;
  margin-right: 16rpx;
  &::after {
    position: absolute;
    top: 20%;
    right: 0;
    width: 1px;
    height: 60%;
    content: '';
    background: #5bb4e8;
  }
}
</style>
