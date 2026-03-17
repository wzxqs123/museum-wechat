<route lang="json5" type="page">
{
  style: {
    navigationBarTitleText: '发票',
    navigationStyle: 'custom',
  },
}
</route>

<template>
  <view class="relative h-screen">
    <fly-navbar title="发票" returnButColorClass="#000" textColor="#000" />

    <view class="top-bg pt-[220rpx] pb-[44rpx] px-[30rpx]">
      <view class="flex items-center">
        <view class="w-[170rpx] text-[30rpx] lh-[45rpx]">开票金额</view>
        <view class="text-[#FF4222]">
          <text class="text-[28rpx]">￥</text>
          <text class="text-[32rpx] font-bold">26000</text>
        </view>
      </view>

      <view class="flex items-center mt-[20rpx]">
        <view class="w-[170rpx] text-[30rpx] lh-[45rpx]">开票方</view>
        <view class="font-bold text-[30rpx]">厦门话来还刷收到公司</view>
      </view>

      <view class="flex items-center mt-[20rpx]">
        <view class="w-[170rpx] text-[30rpx] lh-[45rpx]">开票内容</view>
        <view class="font-bold text-[30rpx]">厦门话来还刷收到公司</view>
      </view>
    </view>
    <wd-form ref="form" :model="model" :rules="rules">
      <view class="bg-[#fff] mt-[20rpx] mx-[30rpx] w-auto p-[30rpx] rounded-[24rpx]">
        <view class="text-[32rpx] font-bold mb-[20rpx]">01 填写发票信息</view>

        <wd-cell-group border>
          <wd-cell
            prop="value1"
            title="类型"
            required
            title-width="120rpx"
            custom-value-class="cell-left"
          >
            <view style="text-align: left">
              <view
                class="flex justify-between items-center border-[#F3F4F8]"
                @click="showPop = true"
              >
                <view>
                  <view class="text-[28rpx]">电子普通发票</view>
                  <view class="text-[#999A9F] text-[24rpx] mt-[2rpx]">
                    提交开票申请后7日内发至电子邮箱
                  </view>
                </view>

                <wd-icon name="chevron-right" size="22px" color="#999A9F"></wd-icon>
              </view>
            </view>
          </wd-cell>

          <wd-cell
            prop="value2"
            title="抬头"
            required
            title-width="120rpx"
            custom-value-class="cell-left"
          >
            <view style="text-align: left">
              <view
                class="flex justify-between items-center border-[#F3F4F8]"
                @click="showRisePop = true"
              >
                <view>
                  <view class="text-[28rpx]">厦门畅行天下科技有限公司</view>
                  <view class="text-[#999A9F] text-[24rpx] mt-[2rpx]">
                    税号：465456456654564654
                  </view>
                  <view
                    class="bg-[#F3F4F8] flex items-center justify-center rounded-[4rpx] w-[60rpx] h-[35rpx] text-[#767675] text-[22rpx]"
                  >
                    企业
                  </view>
                </view>

                <wd-icon name="chevron-right" size="22px" color="#999A9F"></wd-icon>
              </view>
            </view>
          </wd-cell>

          <wd-cell prop="remarks" title="备注" title-width="120rpx" custom-value-class="cell-left">
            <view style="text-align: left">
              <view class="flex justify-between items-center border-[#F3F4F8]">
                <view
                  :class="isRemarkPresent(tag.value) ? 'select-tag-box' : 'tag-box'"
                  v-for="(tag, idx) in remarks"
                  :key="idx"
                  @click="handleTag(tag.value)"
                >
                  {{ tag.title }}
                </view>
              </view>
            </view>
          </wd-cell>
        </wd-cell-group>
      </view>

      <view class="bg-[#fff] mt-[20rpx] mx-[30rpx] w-auto p-[30rpx] rounded-[24rpx]">
        <view class="text-[32rpx] font-bold mb-[20rpx]">02 填写接受信息</view>

        <wd-input
          label="邮箱"
          label-width="100px"
          prop="email"
          clearable
          v-model="model.email"
          placeholder="请输入邮箱"
          :rules="[{ required: true, message: '请输入邮箱' }]"
        />
      </view>
    </wd-form>

    <view
      class="px-[32rpx] py-[18rpx] bg-[#ffffff] absolute bottom-0 left-0 right-0 z-[3]"
      :style="{
        paddingBottom: 'env(safe-area-inset-bottom)',
      }"
    >
      <wd-button custom-class="!w-full !bg-[#FF5D15]" @click="handleSave" size="large">
        提交
      </wd-button>
    </view>
  </view>
  <wd-popup v-model="showPop" custom-style="border-radius:32rpx" position="bottom">
    <view class="pop-bg rounded-[24rpx 24rpx 0 0] p-[30rpx] min-h-[448rpx]">
      <view class="w-full flex justify-between items-center mb-[50rpx]">
        <view></view>
        <text class="text-[36rpx]">选择开票类型</text>
        <wd-icon name="close-outline" size="22px" color="#CED5D8"></wd-icon>
      </view>
      <view class="flex justify-between items-center mt-[170rpx] border-b-[1px] border-[#F3F4F8]">
        <view>
          <view class="text-[28rpx]">电子普通发票（数电普票）</view>
          <view class="text-[#999A9F] text-[24rpx] mt-1">提交开票申请后7日内发至电子邮箱</view>
        </view>
        <wd-icon name="check-circle-filled" size="22px" color="#00D7E5"></wd-icon>
      </view>
    </view>
  </wd-popup>

  <!-- 选择报销凭证抬头 -->
  <wd-popup v-model="showRisePop" custom-style="border-radius:32rpx" position="bottom">
    <view class="pop-bg rounded-[24rpx 24rpx 0 0] px-[30rpx] pt-[30rpx] min-h-[400rpx] h-auto">
      <view class="w-full flex justify-between items-center mb-[50rpx]">
        <view></view>
        <text class="text-[36rpx]">选择报销凭证抬头</text>
        <wd-icon name="close-outline" size="22px" color="#CED5D8"></wd-icon>
      </view>
      <view class="text-[26rpx] text-[#9E9E9E] lh-[36rpx] text-center">
        2017年7月1日起，“企业”类型发票请务必填写公司税号。 "非企业性"单位如有税号，则务必填写。
      </view>
      <view class="h-300rpx pb-[60rpx]">
        <InvoiceHeaderItem
          :isCheck="model?.value3 == item?.id"
          :item="item"
          v-for="(item, idx) in testArr"
          :key="idx"
          @onSelect="onSelect"
        />
      </view>

      <AddInvoiceHeaderBtn />
      <wd-gap safe-area-bottom height="0"></wd-gap>
    </view>
  </wd-popup>
</template>

<script lang="ts" setup>
import AddInvoiceHeaderBtn from '@/components/add-Invoice-header-btn/add-Invoice-header-btn.vue'
import InvoiceHeaderItem from './components/Invoice-header-item.vue'
import { FormRules } from 'wot-design-uni/components/wd-form/types'

const testArr = ref<any>([
  { id: 0, title: '厦门畅行天下科技有限公司', type: 'qy', no: '2144454646465464646645' },
  { id: 1, title: '张天天', type: 'gr' },
])
const form = ref()
const showPop = ref(false)
const showRisePop = ref(false)
const remarks = [
  {
    title: '酒店名称',
    value: 0,
  },
  {
    title: '住客姓名',
    value: 1,
  },
  {
    title: '入离时间',
    value: 2,
  },
]
const model = reactive({
  value1: '',
  value2: '',
  value3: '',
  email: '',
  remarks: [],
})

const rules: FormRules = {
  value1: [
    {
      required: true,
      message: '请选择发票类型',
    },
  ],
}

const handleSave = () => {
  // console.log('zzzzz', model)

  form.value
    .validate()
    .then(({ valid, errors }) => {
      if (valid) {
        console.log('验证通过')
        // 这里可以添加保存数据的逻辑
      } else {
        console.log('验证失败', errors)
        // 这里可以添加处理验证失败的逻辑
      }
    })
    .catch((error) => {
      console.error('验证过程中出现错误', error)
    })
}

const handleTag = (value: number) => {
  if (isRemarkPresent(value)) {
    model.remarks.splice(model.remarks.indexOf(value), 1)
    // model.remarks = model.remarks.filter((item) => item !== remarks[idx].title)
    return
  }
  model.remarks.push(value)
}

const isRemarkPresent = (value: number) => {
  return model.remarks.includes(value)
}
const handleType = () => {
  showPop.value = true
}

const onSelect = (params) => {
  // console.log('zxc', params)
  model.value3 = params.id
  showRisePop.value = false
}
</script>

<style lang="scss" scoped>
.top-bg {
  width: 100%;
  height: 180rpx;
  background: linear-gradient(153deg, #dbfdff 0%, #f9ffff 100%);
  border-radius: 0rpx 0rpx 30rpx 0rpx;
}
.pop-bg {
  background: linear-gradient(180deg, #e6fdff 0%, #ffffff 33%);
}
.tag-box {
  padding: 6rpx 12rpx;
  margin-right: 16rpx;
  font-size: 26rpx;
  color: #767675;
  border: 1rpx solid #c7c7c7;
  border-radius: 10rpx;
}
.select-tag-box {
  padding: 6rpx 12rpx;
  margin-right: 16rpx;
  font-size: 26rpx;
  color: #00d7e5;
  background: rgba(0, 215, 229, 0.1);
  border: 1rpx solid #00d7e5;
  border-radius: 10rpx;
}
</style>
