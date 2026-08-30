#version 450

layout(location = 0) in vec4 inPosition;
layout(location = 1) in vec4 inNormal;

layout(binding = 0) uniform UniformBufferObject {
    mat4 view;
    mat4 proj;
    vec4 camPosTime;
} ubo;

layout(location = 0) out vec3 fragNormal;

void main() {
    gl_Position = ubo.proj * ubo.view * vec4(inPosition.xyz, 1.0);
    fragNormal = inNormal.xyz;
}