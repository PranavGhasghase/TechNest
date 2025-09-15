package com.technest.controller;



import java.util.Map;

import org.json.JSONObject;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.ResponseBody;
import com.razorpay.*;
import org.springframework.beans.factory.annotation.Value;




@Controller
public class CreateOrder {
	 @Value("${razorpay.key.id}")
	 private String razorpayKeyId;

	 @Value("${razorpay.key.secret}")
	 private String razorpayKeySecret;
	
	@PostMapping("api/v1/create_order")
	@ResponseBody
    public String orderDetails(@RequestBody Map<String,Object> data) throws RazorpayException { 
        System.out.println(data);
        int amount=Integer.parseInt(data.get("amount").toString());
        
        RazorpayClient client=new RazorpayClient(razorpayKeyId, razorpayKeySecret);
        String receiptId = "txn_" + System.currentTimeMillis();
    

        JSONObject options = new JSONObject();
        options.put("amount", amount*100); // amount in paise = ₹50.00
        options.put("currency", "INR");
        options.put("receipt", receiptId);
        
        Order order = client.Orders.create(options);

        System.out.println(order);
        return order.toString();
    }
}
