<!--
 * @Author: Czy
 * @Date: 2024-08-14 10:52:36
 * @FilePath: /museum-wechat/src/pages/login/index.vue
 *  
-->
<route lang="json5" type="page">
{
  style: {
    navigationBarTitleText: '登录/注册',
    navigationStyle: 'custom',
  },
}
</route>

<template>
  <view class="pt-[290rpx] text-center flex flex-col h-screen relative customBg box-border">
    <image
      src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/logo-icon2.png"
      mode="aspectFit"
      class="mx-auto w-[105rpx] h-[75rpx]"
    />
    <template v-if="isOldAccount">
      <view class="text-[50rpx] mt-[36rpx] font-bold">{{ oldAccountData.lastLoginPhone }}</view>
    </template>
    <template v-else>
      <image
        src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/login-tit.png"
        mode="aspectFit"
        class="mx-auto w-[194rpx] h-[44rpx] mt-[45rpx] mb-[16rpx]"
      />
      <text class="color-[#767675] text-[30rpx]">"博古通今，一键预订精彩"</text>
    </template>

    <!-- <template> -->
    <!-- open-type="getPhoneNumber"
          @getphonenumber="getPhoneCode" -->
    <view class="relative mt-90rpx mb-[78rpx] !w-560rpx !h-100rpx mx-auto" v-if="!isOldAccount">
      <wd-button
        block
        custom-class="!h-100rpx !text-lg"
        custom-style="box-shadow: 0rpx 18rpx 45rpx -13rpx rgba(0,215,229,0.5)"
        open-type="getPhoneNumber"
        @getphonenumber="getPhoneCode"
        :disabled="disabledBtn"
      >
        手机号快捷登录
      </wd-button>
      <view
        class="!w-560rpx !h-100rpx absolute top-0 left-0 z-99"
        v-if="!agreeFlag"
        @click="phoneLogin"
      ></view>
    </view>

    <view class="relative mt-90rpx mb-[78rpx] !w-560rpx !h-100rpx mx-auto" v-else>
      <wd-button
        block
        custom-class="!h-100rpx !text-lg"
        custom-style="box-shadow:0rpx 18rpx 45rpx -13rpx rgba(0,215,229,0.5)"
        @click="oldPhoneLogin"
      >
        立即登录
      </wd-button>
      <view
        class="bg-[#803B00] py-[6rpx] text-[24rpx] text-[#fff] absolute top-[-20rpx] right-[0rpx] px-[16rpx] rounded-[132rpx]"
      >
        上次登录过
      </view>
      <!-- <view class="text-[#767675] mt-[50rpx]" >
       
      </view> -->
      <view class="relative mt-[20rpx]">
        <wd-button
          block
          custom-class="!text-[#767675] "
          open-type="getPhoneNumber"
          @getphonenumber="getPhoneCode"
          :disabled="disabledBtn"
          type="text"
        >
          使用其他手机号码登录
        </wd-button>
        <view
          class="!w-full !h-50rpx absolute top-0 left-0 z-99"
          v-if="!agreeFlag"
          @click="phoneLogin"
        ></view>
      </view>
    </view>

    <wd-checkbox
      v-model="agreeFlag"
      size="large"
      custom-class="absolute left-[60rpx] bottom-[100rpx]"
    >
      <view
        class="color-[#9E9E9E] text-[22rpx] w-[600rpx] text-left text-wrap pt-[30rpx]"
        style="white-space: normal"
      >
        我已阅读同意
        <text class="color-[#2F2F2F]" @click.stop="onPrivacy">《平台服务协议》</text>
        ，如果您的手机未注册，登录的时候将为您自动注册
      </view>
      <!-- 我已经阅读并同意
     -->
    </wd-checkbox>
    <!-- </template> -->

    <wd-message-box selector="wd-message-box-slot">
      <text class="color-[#767675] text-[26rpx]">
        请阅读并同意嗨行平台的
        <text class="color-[#2F2F2F]" @click="onPrivacy">《平台服务协议》</text>
      </text>
    </wd-message-box>
  </view>
  <wd-overlay :show="showLoading" @click="showLoading = false" class="!bg-red">
    <view class="flex h-100% items-center justify-center">
      <wd-loading size="50px" color="#00D7E5" />
    </view>
  </wd-overlay>
  <zero-privacy onNeed position="bottom" color="#FFD832" @needAuthorization="needAuthorization" />
</template>

<script lang="ts" setup>
import { useMessage, useToast } from 'wot-design-uni'
import { useUserStore } from '@/store'
import { GetAppUserInfo, GetAccessToken, Reservation, IdaasLogin } from '@/service/user/user'
const showLoading = ref(false)
const message = useMessage('wd-message-box-slot')
const message1 = useMessage()

const toast = useToast()
const agreeFlag = ref<boolean>(false)
const loginData = ref({
  openId: '',
  isNew: false,
})
const isOldAccount = ref<boolean>(false) // 是否有上次登录账号
const oldAccountData = ref<any>({
  lastLoginPhone: '',
  encryptData: '',
})

const disabledBtn = ref(false)
const { setUserInfo, updateBaseInfoData } = useUserStore()
const byPhoneLogin = async () => {
  const loginRes = await wx.login()
  const { code } = loginRes
  if (code) {
    const idaasLoginRes = await IdaasLogin({
      appid: import.meta.env.VITE_WX_APPID,
      platform: 'WECHAT',
      code,
      loginType: 'MINI_PROGRAM',
    })
    console.log('idassn拿的', idaasLoginRes?.data)

    const { openId: idaasOpenId } = idaasLoginRes?.data || {}
    //  refresh('userInfo', { openId: idaasOpenId, idaasToken });
    //       setStorageSync(Constants.OPEN_ID, idaasOpenId); // 缓存openid 用于支付
    setUserInfo({ openid: idaasOpenId })
    disabledBtn.value = false
    loginData.value.openId = idaasOpenId
    // 判断是否有上次登录手机号
    if (idaasLoginRes?.data?.lastLogin) {
      isOldAccount.value = true
      oldAccountData.value = idaasLoginRes?.data?.lastLogin
    }

    // if (idaasToken) {
    //   // 直接登录
    //   console.log('登录过')
    //   // agreeFlag.value = true
    //   getAccessToken(idaasToken)
    // } else {
    //   // 没注册过
    //   console.log('没登录过')
    //   disabledBtn.value = false
    //   loginData.value.openId = idaasOpenId
    //   // decryptPhoneNumber(idaasOpenId, iv, encryptedData)
    // }
  }
}
const getPhoneCode = (e) => {
  console.log('eeeee', e)
  if (e.errMsg === 'getPhoneNumber:fail user deny') {
    message1
      .alert({
        msg: '请重新授权哦',
        title: '授权失败',
      })
      .then(() => {
        console.log('点击了确定按钮')
      })
      .catch(() => {
        console.log('点击了取消按钮')
      })
    return
  }
  const { code } = e
  if (code) {
    decryptPhoneNumber(loginData.value.openId, code)
  }
}

// 解密手机号并且获取内部服务token
const decryptPhoneNumber = async (openId: string, code: string) => {
  try {
    // console.log('zzzzzz', openId)
    showLoading.value = true
    const curOpenId = openId
    if (!curOpenId) {
      return
    }
    // setStorageSync(Constants.OPEN_ID, curOpenId)
    const res = await IdaasLogin({
      openId: curOpenId,
      code,
      loginType: 'MINI_PROGRAM_PHONE_DECRYPT',
      ubp: 'temporary',
      platform: 'WECHAT',
    })
    console.log('解密手机号', res.data)
    showLoading.value = false
    if (res?.data?.token) {
      getAccessToken(res?.data?.token)
    }
  } catch (error) {
    toast.show({
      position: 'bottom',
      msg: '登录失败，请重试',
    })
    showLoading.value = false
    // triggerNum.current--
    // fullLogin()
  }
}
// 获取内部服务token并更新用户信息
const getAccessToken = (idaasToken) => {
  console.log('进来')

  GetAccessToken(idaasToken)
    .then(async (res) => {
      console.log('res', res)

      if (res?.data) {
        setUserInfo({ token: res?.data }) // 拿到token 存本地
        // 首次注册需要初始化
        await updateBaseInfoData() // 获取用户基本信息 存本地

        GetAppUserInfo()
          .then((res) => {
            setUserInfo(res?.data) // 拿到个人信息 存本地
            console.log('res?.datares?.data', res?.data)
            showLoading.value = false

            // 每次调用户同意协议接口
            Reservation({ file: 'xxxxx' }).then(() => {
              toast.show({
                msg: '登录成功，即将跳转',
                opened: () => {
                  setTimeout(() => {
                    uni.reLaunch({ url: '/pages/index/index' })
                  }, 500)
                },
              })
            })
          })
          .catch(() => (showLoading.value = false))
        // setStorageSync(Constants.APP_TOKEN, res?.data)
        // fetchUserInfo()
      } else {
        showLoading.value = false
      }
    })
    .catch((err) => {
      toast.error('登录失败')
      console.log('登录失败', err)

      showLoading.value = false
    })
}

const oldPhoneLogin = () => {
  if (!agreeFlag.value) {
    phoneLogin()
    return
  }

  showLoading.value = true
  IdaasLogin({
    openId: loginData.value.openId,
    encryptedPhone: oldAccountData.value.encryptData,
    loginType: 'MINI_PROGRAM_PHONE_DECRYPT',
    ubp: 'temporary',
    platform: 'IDAAS',
  })
    .then((res) => {
      if (res?.data?.token) {
        getAccessToken(res?.data?.token)
      }
    })
    .finally(() => (showLoading.value = false))
}

const phoneLogin = () => {
  if (!agreeFlag.value) {
    message
      .confirm({
        title: '平台服务协议',
        confirmButtonText: '同意',
        cancelButtonText: '不同意',
        cancelButtonProps: {
          type: 'info',
          plain: true,
          hairline: true,
          customClass: '!h-[86rpx] !text-[28rpx]',
        },
        confirmButtonProps: {
          customClass: '!h-[86rpx] !text-[28rpx]',
        },
      })
      .then(() => {
        agreeFlag.value = true
      })
      .catch(() => {
        agreeFlag.value = false
        toast.show({
          position: 'middle',
          msg: '请阅读并勾选平台服务协议',
        })
      })
  } else {
    // loginPending.value = false
  }
}

const onPrivacy = () => {
  // console.log('点击')
  uni.navigateTo({
    url: '/pages-sub/user-agreement/index',
  })
}
onMounted(() => {
  byPhoneLogin()
})
const needAuthorization = (params) => {
  console.log('params', params)
}
</script>

<style lang="scss" scoped>
//
:deep(.wd-overlay) {
  // background-color: #fff !important;
}
.customBg {
  background: url('https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/login-bg.png')
    0 0 no-repeat;
  background-size: 100% 100%;
}
</style>
