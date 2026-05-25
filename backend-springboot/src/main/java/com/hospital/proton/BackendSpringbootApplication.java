package com.hospital.proton.controller;

import org.springframework.web.bind.annotation.*;
import org.springframework.http.ResponseEntity;
import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/v1/appointments")
@CrossOrigin(origins = "https://proton.whuh.com") // 严格限制跨域，确保安全
public class AppointmentController {

    /**
     * 接收前端的挂号/就诊评估请求
     */
    @PostMapping("/submit")
    public ResponseEntity<Map<String, Object>> submitAppointment(@RequestBody AppointmentRequest request) {
        
        // TODO: 1. 验证患者信息 (防注入、实名认证)
        // TODO: 2. 调用 Service 层算法，检查号源并发锁
        // TODO: 3. 通过安全隧道将数据同步至医院内网 HIS 系统
        
        // 模拟成功响应
        Map<String, Object> response = new HashMap<>();
        response.put("status", "success");
        response.put("message", "评估请求已接收，请等待短信通知。");
        response.put("trackingId", "PRT-20260524-8839"); // 返回追踪号
        
        return ResponseEntity.ok(response);
    }
}

// 接收数据的内部实体类
class AppointmentRequest {
    public String patientName;
    public String idCardNumber; // 实际开发中需通过加密传输
    public String cancerType;
}