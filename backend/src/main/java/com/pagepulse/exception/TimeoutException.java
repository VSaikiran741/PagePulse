package com.pagepulse.exception;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.ResponseStatus;

@ResponseStatus(HttpStatus.GATEWAY_TIMEOUT)
public class TimeoutException extends RuntimeException {
    public TimeoutException(String url) {
        super("Request timed out after 10 seconds for: '" + url + "'");
    }
}
