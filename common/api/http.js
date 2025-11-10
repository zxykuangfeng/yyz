// http.js

const BASE_URL = 'https://api.example.com'; // 你的服务端 API 地址

function request(url, method = 'GET', data = {}) {
  return new Promise((resolve, reject) => {
    uni.request({
      url: BASE_URL + url,
      method,
      data,
      success: (res) => {
        // 在这里可以对响应进行处理，例如判断状态码等
        resolve(res.data);
      },
      fail: (err) => {
        // 处理请求失败的情况
        reject(err);
      }
    });
  });
}

export  function get (url, data) {
    return request(url, 'GET', data);
};

export  function post(url, data)  {
    return request(url, 'POST', data);
};