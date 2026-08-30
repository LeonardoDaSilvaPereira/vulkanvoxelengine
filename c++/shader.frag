#version 450

layout(location = 0) in vec3 fragNormal;
layout(location = 0) out vec4 outColor;

void main() {
    vec3 lightDir = normalize(vec3(0.5, 1.0, 0.3));
    float diff = max(dot(normalize(fragNormal), lightDir), 0.2);
    
    vec3 blockColor = (fragNormal.y > 0.5) ? vec3(0.3, 0.7, 0.2) : vec3(0.5, 0.4, 0.3);
    
    outColor = vec4(blockColor * diff, 1.0);
}