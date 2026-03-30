package com.company.adsdemo.model;

import com.fasterxml.jackson.annotation.JsonInclude;

@JsonInclude(JsonInclude.Include.NON_NULL)
public record Creative(
        String type,       // "image" | "html"
        String imageUrl,   // used when type = "image"
        String html,       // used when type = "html"
        String clickUrl,
        String title
) {
    public static Creative image(String imageUrl, String clickUrl, String title) {
        return new Creative("image", imageUrl, null, clickUrl, title);
    }

    public static Creative html(String html, String clickUrl, String title) {
        return new Creative("html", null, html, clickUrl, title);
    }
}
