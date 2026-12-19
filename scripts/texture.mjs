export function initialize(){
  const canvas=document.createElement('canvas'), gl=canvas.getContext('webgl2',{premultipliedAlpha:false,preserveDrawingBuffer:true});
  const ext=gl.getExtension('EXT_texture_compression_bptc');
  if(!ext) throw Error('BC7 non disponibile su questa GPU');
  const program=gl.createProgram();
  for(const [type,src] of [[gl.VERTEX_SHADER,'#version 300 es\nvoid main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(p*2.-1.,0,1);}'],[gl.FRAGMENT_SHADER,'#version 300 es\nprecision highp float;uniform sampler2D tex;uniform vec4 rect;uniform vec2 size;out vec4 color;void main(){color=texture(tex,(rect.xy+gl_FragCoord.xy/size*rect.zw)/vec2(textureSize(tex,0)));}']]){
    const shader=gl.createShader(type);gl.shaderSource(shader,src);gl.compileShader(shader);gl.attachShader(program,shader);
  }
  gl.linkProgram(program);
  if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program));
  gl.useProgram(program);
  const dxt=gl.getExtension('WEBGL_compressed_texture_s3tc');
  window.loadTexture=(w,h,car)=>{
    const texture=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,texture);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
    gl.compressedTexImage2D(gl.TEXTURE_2D,0,car?dxt.COMPRESSED_RGBA_S3TC_DXT5_EXT:ext.COMPRESSED_RGBA_BPTC_UNORM_EXT,w,h,0,window.bytes);
    if(gl.getError()!==gl.NO_ERROR)throw Error('Texture BC7 non valida');
  };
  window.icon=r=>{
    const w=Math.max(1,Math.ceil(r.width*r.scale)),h=Math.max(1,Math.ceil(r.height*r.scale));
    canvas.width=w;canvas.height=h;gl.viewport(0,0,w,h);
    gl.uniform4f(gl.getUniformLocation(program,'rect'),r.x*r.scale,r.y*r.scale,r.width*r.scale,r.height*r.scale);
    gl.uniform2f(gl.getUniformLocation(program,'size'),w,h);
    gl.drawArrays(gl.TRIANGLES,0,3);
    return canvas.toDataURL('image/png').split(',')[1];
  };
}
