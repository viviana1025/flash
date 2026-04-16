const http = uni.$u.http;
	
export const uploadPic = 
(pic, config={filePath: pic, name: 'file', custom: {auth: true}, formData: {fileType: '2', fileContainerName: 'default'}}, ) =>
http.upload('/common/upload', config).then(res => {
		console.log("上传成功")
		console.log(res);
		return res;
	}).catch(err => {
		console.log(err);
		return err;
	})


//post的第二个参数为请求参数params，而第三个参数才为配置项，也就是config，所有的配置项都在config 里面，比如custom就是配置项里面的一项
export const getSMSCode = (phone, longitude, latitude, type, config={custom: {auth: true}}) =>
http.post('/common/sms/code',
	{
		phone: phone,
		currentLongitude: longitude,
		currentLatitude: latitude,
		type: type
	}, config).then(res => {
		console.log("发送验证码")
		console.log(res);
	}).catch(err => {
		console.log(err);
	})

export const getUserInfo = (that, config={custom: {auth: true}}) =>
http.post('/user/getUserInfo', {}, config).then(res => {
	console.log(res);
}).catch(err => {
	console.log(err);
})