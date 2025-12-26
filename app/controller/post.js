'use strict';

const Controller = require('egg').Controller;

//token:this.ctx.app.config.tokenName
class PostController extends Controller { 
    async getDataDetial() {
        this.ctx.body = {
            res:"wsq"
        }
    }
    async setCookies() {
        const formData = this.ctx.request.body;
        this.ctx.cookies.set(formData.title,formData.data,{
            httpOnly:false
        })
        this.ctx.body = {
            formData
        }
    }
    async getMemberDetail() {
        let msg = this.ctx.request.body;
        let getMemberDetail = await this.ctx.service.api.curlPost("v1/alliance/getMemberDetail", msg)
        this.ctx.body = {
            getMemberDetail
        }
    }
    async getSign() {
        let msg = this.ctx.request.body;
        let SignList = await this.ctx.service.api.curlPost("v1/oss/getSign", msg)
        this.ctx.body = {
            SignList
        }
    }
    async joinAlliance() {
        let msg = this.ctx.request.body;
        let joinAllianceList = await this.ctx.service.api.curlPost("v1/alliance/joinAlliance", msg)
        console.log(joinAllianceList);
        this.ctx.body = {
            joinAllianceList
        }
    }
    async testcode() {
        let msg = this.ctx.request.body;
        let testcode = await this.ctx.service.api.curlPost("v1/base/checkSvgCode", msg)
        console.log(testcode);
        this.ctx.body = {
            testcode
        }
    }
}

module.exports = PostController