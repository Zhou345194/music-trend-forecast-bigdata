import csv
import urllib.request
import urllib.parse
import json
import base64
from Crypto.Cipher import AES
import codecs

# 设置请求头信息，模拟浏览器访问
headers = {
    "Referer": "http://music.163.com",
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/89.0.4350.7 Safari/537.36",
}

# 网易云音乐API接口地址
url = "https://music.163.com/weapi/user/getfolloweds?csrf_token="


def get_params_first(userId, offset):
    # 打印用户ID和偏移量（用于调试）
    print(f'userId ->{userId}')
    print(f'offset ->{offset}')
    # 构造第一个参数字符串，包括用户ID、偏移量和其他固定参数
    params_first = '{"userId":"' + userId + '","offset":"' + str(
        offset) + '","total":"false","limit":"20","csrf_token":"6f033a3138de5a06cea24807ba88e40b"}'
    return params_first


params_second = "010001"  # RSA加密使用的公钥指数
params_thrid = "00e0b509f6259df8642dbc35662901477df22677ec152b5ff68ace615bb7b725152b3ab17a876aea8a5aa76d2e417629ec4ee341f56135fccf695280104e0312ecbda92557c93870114af6c9d05c4f7f0c3685b7a46bee255932575cce10b424d813cfe4875d3e82047b97ddef52741d546b8e289dc6935b3ece0462db0a22b8e7"
params_forth = "0CoJUm6Qyw8W8jud"  # AES加密的密钥


def aesEncrypt(text, key):
    """
    使用AES算法对文本进行加密。

    :param text: 要加密的文本
    :param key: 加密密钥
    :return: 加密后的文本
    """
    pad = 16 - len(text) % 16  # 计算需要填充的长度
    text = text + pad * chr(pad)  # 填充文本以满足AES块大小要求
    encryptor = AES.new(key.encode('utf-8'), AES.MODE_CBC, b'0102030405060708')  # 创建AES加密器
    ciphertext = encryptor.encrypt(text.encode('utf-8'))  # 对文本进行加密
    return base64.b64encode(ciphertext).decode('utf-8')  # 将加密后的字节转换为base64编码的字符串并返回


def get_params(text, userId, offset):
    """
    获取最终加密后的参数。

    :param text: 用于AES加密的随机文本
    :param userId: 用户ID
    :param offset: 查询结果的偏移量
    :return: 最终加密后的参数
    """
    params_first = get_params_first(userId, offset)  # 获取第一个参数
    params = aesEncrypt(params_first, params_forth)  # 使用默认密钥对第一个参数进行AES加密
    params = aesEncrypt(params, text)  # 再次使用提供的text作为密钥进行AES加密
    return params


def rsaEncrypt(pubKey, text, modulus):
    """
    使用RSA算法对文本进行加密。

    :param pubKey: RSA公钥指数
    :param text: 要加密的文本
    :param modulus: RSA模数
    :return: 加密后的文本
    """
    text = text[::-1]  # 反转文本
    rs = int(codecs.encode(text.encode('utf-8'), 'hex_codec'), 16) ** int(pubKey, 16) % int(modulus, 16)
    return format(rs, 'x').zfill(256)  # 格式化加密结果并返回


def get_encSecKey(text):
    """
    获取encSecKey值，用于解密服务器响应。

    :param text: 用于加密的随机文本
    :return: encSecKey值
    """
    pubKey = params_second
    moudulus = params_thrid
    encSecKey = rsaEncrypt(pubKey, text, moudulus)
    return encSecKey


# 设定要查询的用户ID和初始偏移量
userId = "6228671"
offset = 0

# 循环获取关注列表直到达到最大偏移量
while True:
    text = "A" * 16  # 生成一个16个'A'组成的字符串作为加密用的随机文本
    params = get_params(text, userId, offset)  # 获取加密后的参数
    encSecKey = get_encSecKey(text)  # 获取encSecKey
    formdata = {
        "params": params,
        "encSecKey": encSecKey
    }
    # 发送POST请求到网易云音乐API，并解析返回的JSON数据
    response = urllib.request.urlopen(
        urllib.request.Request(url=url, data=urllib.parse.urlencode(formdata).encode("utf-8"), headers=headers))
    temp_data = json.loads(response.read().decode("utf-8"))["followeds"]
    length = len(temp_data)

    # 遍历返回的关注者列表，打印用户ID并将数据保存到CSV文件中
    for eve_data in temp_data:
        user_id = eve_data["userId"]
        print(f'用户ID -->{user_id}')
        xlsx_items = {'user_id': user_id}
        with open('网易云用户数据/UserID.csv', 'a', newline='', encoding='utf-8') as file:
            writer = csv.DictWriter(file, fieldnames=xlsx_items.keys())
            if file.tell() == 0:  # 如果文件为空，则写入表头
                writer.writeheader()
            writer.writerow(xlsx_items)

    # 更新偏移量，如果达到最大偏移量则停止循环
    if offset < 10000:
        offset += 20
    else:
        break