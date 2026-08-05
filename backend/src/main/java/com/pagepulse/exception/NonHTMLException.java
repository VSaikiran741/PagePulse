package com.pagepulse.exception;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.ResponseStatus;

@ResponseStatus(HttpStatus.UNSUPPORTED_MEDIA_TYPE)
public class NonHTMLException extends RuntimeException {
    public NonHTMLException(String contentType) {
        super("Response is not HTML (Content-Type: '" + contentType +
              "'). Only HTML pages can be audited.");
    }
}
