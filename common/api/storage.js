// 存储登录信息
uni.setStorage({
  key: 'userInfo',
  data: { /* 用户登录信息 */ },
  success: function () {
    console.log('登录信息存储成功');
  }
});

// 获取登录信息
uni.getStorage({
  key: 'userInfo',
  success: function (res) {
    console.log('获取到登录信息', res.data);
  }
});


export function checkUserLogin() {
 return new Promise((resolve, reject) => {
	 console.log(333333333)
    uni.getStorage({
      key: 'token',
      success: function (res) {
        // 如果存在token
        if (res) {
          resolve(true);
        } else {
          resolve(false);
        }
      },
      fail: function (error) {
		  
		  console.log(error)
        reject(error);
      }
    });
  });
}