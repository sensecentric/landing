
const WORDS = { sense: ["M698.84 3.84C681.56 3.84 667.16 1.28 655.64 -3.52C644.44 -8.32 635.8 -15.36 629.72 -24C623.64 -32.64 620.44 -42.56 619.48 -53.76L661.4 -55.68C663 -46.72 666.52 -39.68 672.28 -34.88C678.04 -30.08 687 -27.52 699.16 -27.52C708.76 -27.52 716.12 -29.12 720.92 -32.32C726.04 -35.2 728.6 -40 728.6 -46.72C728.6 -50.56 727.64 -53.76 725.72 -56.32C724.12 -58.88 720.6 -61.12 715.16 -63.04C710.04 -64.96 702.36 -66.88 692.44 -68.8C675.16 -71.68 661.72 -75.52 651.8 -79.68C641.88 -84.16 635.16 -89.6 631 -96.32C627.16 -103.04 625.24 -111.04 625.24 -120.96C625.24 -136.96 631.32 -150.08 643.48 -160C655.96 -169.92 673.88 -174.72 697.56 -174.72C713.88 -174.72 727.64 -172.16 738.2 -167.04C748.76 -161.6 756.76 -154.88 762.2 -146.24C767.64 -137.6 770.52 -127.68 771.48 -117.12L729.88 -115.2C729.56 -120.64 728.28 -125.44 726.04 -129.6C723.8 -133.76 720.28 -137.28 715.48 -139.52C710.68 -142.08 704.6 -143.36 696.92 -143.36C687.32 -143.36 679.96 -141.44 675.16 -137.6C670.04 -133.76 667.48 -128.64 667.48 -122.24C667.48 -117.76 668.44 -113.92 670.68 -111.04C672.6 -108.16 676.12 -105.6 680.92 -104C685.72 -102.08 692.44 -100.48 701.08 -98.88C718.68 -96.32 732.44 -92.8 742.68 -88.32C752.92 -83.84 760.28 -78.4 764.76 -71.68C768.92 -64.96 771.16 -56.64 771.16 -47.36C771.16 -31.04 764.76 -18.24 751.64 -9.28C738.52 -0.64 720.92 3.84 698.84 3.84Z", "M864.28 3.84C847.32 3.84 832.28 0.32 819.8 -7.04C807.32 -14.4 797.4 -24.96 790.68 -38.4C783.96 -51.84 780.44 -67.52 780.44 -85.44C780.44 -103.36 783.96 -119.04 790.68 -132.48C797.4 -145.6 807 -156.16 819.48 -163.52C831.96 -170.88 846.68 -174.72 863.32 -174.72C879.64 -174.72 893.72 -171.2 906.2 -163.84C918.36 -156.48 927.64 -146.24 934.36 -132.48C941.08 -118.72 944.28 -102.4 944.28 -83.2L944.28 -73.92L823 -73.92C823.96 -58.88 828.12 -47.68 835.48 -40.32C842.84 -32.64 852.44 -28.8 864.6 -28.8C873.88 -28.8 881.24 -31.04 887.32 -35.2C893.4 -39.36 897.88 -45.12 900.12 -52.48L942.04 -49.92C937.24 -33.28 928.28 -20.16 914.52 -10.56C900.76 -0.96 883.8 3.84 864.28 3.84ZM823 -101.44L902.04 -101.44C901.08 -115.2 897.24 -125.44 890.2 -132.16C883.16 -138.88 874.2 -142.4 863.32 -142.4C852.44 -142.4 843.48 -138.88 836.44 -131.84C829.08 -124.8 824.6 -114.56 823 -101.44Z", "M963.48 0L963.48 -170.88L1000.6 -170.88L1002.2 -122.88L997.4 -124.8C999 -136.64 1002.52 -146.24 1007.96 -153.6C1013.4 -160.96 1019.8 -166.08 1027.48 -169.6C1035.16 -173.12 1043.48 -174.72 1052.76 -174.72C1065.24 -174.72 1076.12 -171.84 1084.76 -166.4C1093.4 -160.96 1099.8 -153.28 1104.28 -143.68C1108.76 -133.76 1111 -122.56 1111 -109.76L1111 0L1070.04 0L1070.04 -96.64C1070.04 -106.24 1069.08 -114.24 1067.16 -120.96C1065.24 -127.68 1062.04 -132.48 1057.56 -136C1053.4 -139.52 1047.64 -141.44 1040.28 -141.44C1029.4 -141.44 1020.76 -137.6 1014.36 -129.92C1007.64 -122.24 1004.44 -111.04 1004.44 -96.64L1004.44 0L963.48 0Z", "M1208.28 3.84C1191 3.84 1176.6 1.28 1165.08 -3.52C1153.88 -8.32 1145.24 -15.36 1139.16 -24C1133.08 -32.64 1129.88 -42.56 1128.92 -53.76L1170.84 -55.68C1172.44 -46.72 1175.96 -39.68 1181.72 -34.88C1187.48 -30.08 1196.44 -27.52 1208.6 -27.52C1218.2 -27.52 1225.56 -29.12 1230.36 -32.32C1235.48 -35.2 1238.04 -40 1238.04 -46.72C1238.04 -50.56 1237.08 -53.76 1235.16 -56.32C1233.56 -58.88 1230.04 -61.12 1224.6 -63.04C1219.48 -64.96 1211.8 -66.88 1201.88 -68.8C1184.6 -71.68 1171.16 -75.52 1161.24 -79.68C1151.32 -84.16 1144.6 -89.6 1140.44 -96.32C1136.6 -103.04 1134.68 -111.04 1134.68 -120.96C1134.68 -136.96 1140.76 -150.08 1152.92 -160C1165.4 -169.92 1183.32 -174.72 1207 -174.72C1223.32 -174.72 1237.08 -172.16 1247.64 -167.04C1258.2 -161.6 1266.2 -154.88 1271.64 -146.24C1277.08 -137.6 1279.96 -127.68 1280.92 -117.12L1239.32 -115.2C1239 -120.64 1237.72 -125.44 1235.48 -129.6C1233.24 -133.76 1229.72 -137.28 1224.92 -139.52C1220.12 -142.08 1214.04 -143.36 1206.36 -143.36C1196.76 -143.36 1189.4 -141.44 1184.6 -137.6C1179.48 -133.76 1176.92 -128.64 1176.92 -122.24C1176.92 -117.76 1177.88 -113.92 1180.12 -111.04C1182.04 -108.16 1185.56 -105.6 1190.36 -104C1195.16 -102.08 1201.88 -100.48 1210.52 -98.88C1228.12 -96.32 1241.88 -92.8 1252.12 -88.32C1262.36 -83.84 1269.72 -78.4 1274.2 -71.68C1278.36 -64.96 1280.6 -56.64 1280.6 -47.36C1280.6 -31.04 1274.2 -18.24 1261.08 -9.28C1247.96 -0.64 1230.36 3.84 1208.28 3.84Z", "M1373.72 3.84C1356.76 3.84 1341.72 0.32 1329.24 -7.04C1316.76 -14.4 1306.84 -24.96 1300.12 -38.4C1293.4 -51.84 1289.88 -67.52 1289.88 -85.44C1289.88 -103.36 1293.4 -119.04 1300.12 -132.48C1306.84 -145.6 1316.44 -156.16 1328.92 -163.52C1341.4 -170.88 1356.12 -174.72 1372.76 -174.72C1389.08 -174.72 1403.16 -171.2 1415.64 -163.84C1427.8 -156.48 1437.08 -146.24 1443.8 -132.48C1450.52 -118.72 1453.72 -102.4 1453.72 -83.2L1453.72 -73.92L1332.44 -73.92C1333.4 -58.88 1337.56 -47.68 1344.92 -40.32C1352.28 -32.64 1361.88 -28.8 1374.04 -28.8C1383.32 -28.8 1390.68 -31.04 1396.76 -35.2C1402.84 -39.36 1407.32 -45.12 1409.56 -52.48L1451.48 -49.92C1446.68 -33.28 1437.72 -20.16 1423.96 -10.56C1410.2 -0.96 1393.24 3.84 1373.72 3.84ZM1332.44 -101.44L1411.48 -101.44C1410.52 -115.2 1406.68 -125.44 1399.64 -132.16C1392.6 -138.88 1383.64 -142.4 1372.76 -142.4C1361.88 -142.4 1352.92 -138.88 1345.88 -131.84C1338.52 -124.8 1334.04 -114.56 1332.44 -101.44Z"], centric: ["M1572.76 3.84C1555.8 3.84 1540.76 0.32 1528.28 -7.04C1515.8 -14.4 1505.88 -24.96 1498.84 -38.4C1492.12 -51.84 1488.6 -67.52 1488.6 -85.44C1488.6 -103.36 1492.12 -119.04 1498.84 -132.48C1505.88 -145.6 1515.8 -156.16 1528.28 -163.52C1540.76 -170.88 1555.8 -174.72 1572.76 -174.72C1587.16 -174.72 1600.28 -172.16 1611.48 -167.04C1622.68 -161.92 1631.96 -154.56 1639.32 -145.28C1646.36 -135.68 1650.84 -124.16 1652.44 -110.4L1610.2 -108.16C1608.6 -119.04 1604.12 -127.36 1597.4 -132.8C1590.68 -138.56 1582.68 -141.44 1572.76 -141.44C1559.64 -141.44 1549.4 -136.32 1542.04 -126.4C1534.68 -116.48 1531.16 -103.04 1531.16 -85.44C1531.16 -67.84 1534.68 -54.08 1542.04 -44.16C1549.4 -34.24 1559.64 -29.44 1572.76 -29.44C1582.68 -29.44 1591 -32.32 1597.72 -38.08C1604.44 -43.84 1608.6 -52.8 1610.2 -64.96L1652.44 -63.04C1650.84 -49.28 1646.36 -37.44 1639.32 -27.52C1632.28 -17.6 1623 -9.6 1611.8 -4.16C1600.6 1.28 1587.48 3.84 1572.76 3.84Z", "M1742.04 3.84C1725.08 3.84 1710.04 0.32 1697.56 -7.04C1685.08 -14.4 1675.16 -24.96 1668.44 -38.4C1661.72 -51.84 1658.2 -67.52 1658.2 -85.44C1658.2 -103.36 1661.72 -119.04 1668.44 -132.48C1675.16 -145.6 1684.76 -156.16 1697.24 -163.52C1709.72 -170.88 1724.44 -174.72 1741.08 -174.72C1757.4 -174.72 1771.48 -171.2 1783.96 -163.84C1796.12 -156.48 1805.4 -146.24 1812.12 -132.48C1818.84 -118.72 1822.04 -102.4 1822.04 -83.2L1822.04 -73.92L1700.76 -73.92C1701.72 -58.88 1705.88 -47.68 1713.24 -40.32C1720.6 -32.64 1730.2 -28.8 1742.36 -28.8C1751.64 -28.8 1759 -31.04 1765.08 -35.2C1771.16 -39.36 1775.64 -45.12 1777.88 -52.48L1819.8 -49.92C1815 -33.28 1806.04 -20.16 1792.28 -10.56C1778.52 -0.96 1761.56 3.84 1742.04 3.84ZM1700.76 -101.44L1779.8 -101.44C1778.84 -115.2 1775 -125.44 1767.96 -132.16C1760.92 -138.88 1751.96 -142.4 1741.08 -142.4C1730.2 -142.4 1721.24 -138.88 1714.2 -131.84C1706.84 -124.8 1702.36 -114.56 1700.76 -101.44Z", "M1841.24 0L1841.24 -170.88L1878.36 -170.88L1879.96 -122.88L1875.16 -124.8C1876.76 -136.64 1880.28 -146.24 1885.72 -153.6C1891.16 -160.96 1897.56 -166.08 1905.24 -169.6C1912.92 -173.12 1921.24 -174.72 1930.52 -174.72C1943 -174.72 1953.88 -171.84 1962.52 -166.4C1971.16 -160.96 1977.56 -153.28 1982.04 -143.68C1986.52 -133.76 1988.76 -122.56 1988.76 -109.76L1988.76 0L1947.8 0L1947.8 -96.64C1947.8 -106.24 1946.84 -114.24 1944.92 -120.96C1943 -127.68 1939.8 -132.48 1935.32 -136C1931.16 -139.52 1925.4 -141.44 1918.04 -141.44C1907.16 -141.44 1898.52 -137.6 1892.12 -129.92C1885.4 -122.24 1882.2 -111.04 1882.2 -96.64L1882.2 0L1841.24 0Z", "M2077.4 0C2060.44 0 2047.64 -3.84 2039.64 -11.84C2031.64 -19.84 2027.8 -32 2027.8 -48.96L2027.8 -210.88L2068.76 -210.88L2068.76 -52.8C2068.76 -44.8 2070.36 -39.36 2073.88 -36.48C2077.4 -33.28 2082.52 -31.68 2089.88 -31.68L2113.88 -31.68L2113.88 0L2077.4 0ZM2000.92 -139.2L2000.92 -170.88L2113.88 -170.88L2113.88 -139.2L2000.92 -139.2Z", "M2134.36 0L2134.36 -170.88L2172.76 -170.88L2174.36 -123.52L2170.84 -124.16C2173.4 -140.48 2178.2 -152.64 2185.24 -160C2192.6 -167.36 2202.2 -170.88 2214.68 -170.88L2230.36 -170.88L2230.36 -135.68L2214.36 -135.68C2205.72 -135.68 2198.36 -134.4 2192.6 -131.84C2186.84 -129.28 2182.68 -125.12 2179.8 -119.68C2176.92 -114.24 2175.32 -107.2 2175.32 -98.56L2175.32 0L2134.36 0Z", "M2244.12 0L2244.12 -170.88L2285.08 -170.88L2285.08 0L2244.12 0ZM2243.48 -193.6L2243.48 -230.08L2286.04 -230.08L2286.04 -193.6L2243.48 -193.6Z", "M2388.44 3.84C2371.48 3.84 2356.44 0.32 2343.96 -7.04C2331.48 -14.4 2321.56 -24.96 2314.52 -38.4C2307.8 -51.84 2304.28 -67.52 2304.28 -85.44C2304.28 -103.36 2307.8 -119.04 2314.52 -132.48C2321.56 -145.6 2331.48 -156.16 2343.96 -163.52C2356.44 -170.88 2371.48 -174.72 2388.44 -174.72C2402.84 -174.72 2415.96 -172.16 2427.16 -167.04C2438.36 -161.92 2447.64 -154.56 2455 -145.28C2462.04 -135.68 2466.52 -124.16 2468.12 -110.4L2425.88 -108.16C2424.28 -119.04 2419.8 -127.36 2413.08 -132.8C2406.36 -138.56 2398.36 -141.44 2388.44 -141.44C2375.32 -141.44 2365.08 -136.32 2357.72 -126.4C2350.36 -116.48 2346.84 -103.04 2346.84 -85.44C2346.84 -67.84 2350.36 -54.08 2357.72 -44.16C2365.08 -34.24 2375.32 -29.44 2388.44 -29.44C2398.36 -29.44 2406.68 -32.32 2413.4 -38.08C2420.12 -43.84 2424.28 -52.8 2425.88 -64.96L2468.12 -63.04C2466.52 -49.28 2462.04 -37.44 2455 -27.52C2447.96 -17.6 2438.68 -9.6 2427.48 -4.16C2416.28 1.28 2403.16 3.84 2388.44 3.84Z"] };
const KEY = [-.56, .62, .55], MIDDLE = 3.72, WIDTH = 11.6, HEIGHT = 3.5, LENGTH = 4.4;
const BODY = `#version 300 es
precision highp float;
layout(location=0) in vec4 corner;
uniform mat3 pose, sunward; uniform vec2 size, middle, place, cuts[16];
uniform float last, unit, radius, casting;
out vec3 local, spot; flat out int part, side;
const float EYE=4.2, TAU=6.2831853, BULGE=1.02957;
vec3 rest(float u,float phi){
	float low=part==int(last)?-1.:cuts[part].x, high=part==0?1.:cuts[part].y;
	float x=side==0?sin(mix(asin(low),asin(high),u)):side==1?low:high;
	float gap=side==1?(part<int(last)?low-cuts[part+1].y:0.):part>0?cuts[part-1].x-high:0.;
	float r=sqrt(max(0.,1.-x*x))*(side==0?1.:gap>1e-4?u:0.);
	return vec3(x,r*cos(phi),r*sin(phi));
}
void main(){
	part=int(corner.w); side=int(corner.z);
	float phi=corner.y*TAU, u=corner.x;
	local=rest(u,phi);
	vec3 world=pose*local;
	spot=sunward*world/1.75;
	if(casting>.5){gl_Position=vec4(spot.xy,-spot.z,1.);return;}
	float w=EYE-world.z;
	vec2 pixel=.5*size+unit*(radius/BULGE*world.xy*EYE/w-middle+place);
	gl_Position=vec4((2.*pixel/size-1.)*w,(8.*w-16.)/6.,w);
}`;
const CAST = `#version 300 es
precision mediump float;
void main(){}`;
const MATTER = `#version 300 es
precision highp float;
precision highp sampler2DShadow;
uniform mat3 pose, before, sunward; uniform sampler2DShadow shadow; uniform float density, lines, day, unit, radius, power, shell, shaded, grain, inside; uniform vec2 cuts[16]; uniform float last, glow, small, carved; uniform vec3 key;
in vec3 local, spot; flat in int part, side;
out vec4 color;
const float EYE=4.2, TAU=6.2831853, BULGE=1.02957;
vec3 ramp(float s,float v){
	s=clamp(s,0.,1.);
	vec3 a=mix(vec3(.0004,.0006,.012),vec3(.004,.0008,.018),v);
	vec3 b=mix(vec3(.0022,.0085,.27),vec3(.042,.0040,.40),v);
	vec3 c=mix(vec3(.010,.045,.95),vec3(.165,.022,.97),v);
	vec3 d=mix(vec3(.060,.215,1.),vec3(.30,.120,1.),v);
	return s<.36?mix(a,b,s/.36*(.45+.55*s/.36)):s<.72?mix(b,c,(s-.36)/.36):mix(c,d,(s-.72)/.28);
}
float shade(vec3 p,vec3 n,vec3 view,int part,bool face,vec3 l){
	float lit=dot(n,l), graze=pow(1.-max(dot(n,view),0.),3.2);
	float bounce=max(dot(n,-l),0.)*graze;
	if(!face){
		float fill=max(dot(n,normalize(vec3(.80,-.46,.38))*pose),0.);
		return .07+.88*pow(max((lit+.26)/1.26,0.),1.15)*(1.-.20*graze)+.46*pow(fill,1.5)+.20*bounce;
	}
	float side=n.x, r=length(p.yz);
	int other=side<0.?part+1:part-1;
	if(other<0||other>int(last))return .1;
	float plane=side<0.?cuts[other].y:cuts[other].x;
	float gap=abs(plane-p.x)+1e-4, depth=max(0.,sqrt(max(0.,1.-p.x*p.x))-r)/gap;
	float facing=dot(p.yz,l.yz)/(r*length(l.yz)+1e-4);
	depth*=mix(1.25,.92,day)/(1.+.38*facing);
	float soft=.30*exp(-depth*depth/.55)+.36*exp(-depth*depth/2.2)+.34*exp(-depth*depth/7.);
	return mix(.006,.055,day)+soft*(.90+.08*facing);
}
const float SIDE=1.;
vec3 abyss(float t,float v){
	t=clamp(t,0.,1.);
	vec3 a=sqrt(mix(vec3(.0004,.0005,.0045),vec3(.0014,.0003,.0060),v));
	vec3 b=sqrt(mix(vec3(.0024,.0045,.105),vec3(.0190,.0016,.130),v));
	vec3 c=sqrt(mix(vec3(.0050,.0260,.560),vec3(.0900,.0085,.560),v));
	vec3 d=sqrt(mix(vec3(.0160,.0850,1.),vec3(.2100,.0420,1.),v));
	vec3 e=t<.34?mix(a,b,t/.34):t<.70?mix(b,c,(t-.34)/.36):mix(c,d,(t-.70)/.30);
	return e*e;
}
vec3 slat(float x,float s,float hue,float slope,float sun,float wide){
	float cut=carved, half_=cut*.5, q=(fract(x)-.5)*SIDE, u=clamp((q+half_)/cut,0.,1.);
	float w=max(0.,u-.09+.07*sun-.05*slope)/.91;
	float open_=1.-(.46*exp(-w*w/.17)+.32*exp(-w*w/.55)+.22*exp(-w*w/1.5));
	vec3 wall=abyss(open_*(.08+.92*s),clamp(hue+.20*(1.-u),0.,1.));
	float past=q>0.?q-half_:1.+q-half_, t=clamp(past/(1.-cut),0.,1.);
	float bevel=(1.-small)*exp(-max(q-half_,0.)/.04)*step(0.,q);
	float top=.98+.20*t*t+.16*bevel;
	float inside=clamp((half_-abs(q))/wide+.5,0.,1.);
	return mix(ramp(s*top+mix(.05,.10,max(day,small)),hue),wall,inside);
}
float edge(vec3 p,bool face,int part){
	float upper=part>0?cuts[part-1].x-cuts[part].y:0., lower=part<int(last)?cuts[part].x-cuts[part+1].y:0.;
	float thin=max(.0052,1.1*length(fwidth(p))*.5);
	if(face)return exp(-pow((sqrt(max(0.,1.-p.x*p.x))-length(p.yz))/thin,2.))*.45;
	float round_=max(length(p.yz),.05), a=(cuts[part].y-p.x)/round_/thin, b=(p.x-cuts[part].x)/round_/thin;
	return exp(-a*a)*smoothstep(.004,.05,upper)+exp(-b*b)*smoothstep(.004,.05,lower);
}
const vec2 SPOTS[24]=vec2[24](vec2(0.144338,0.000000),vec2(-0.184342,0.168873),vec2(0.028217,-0.321513),vec2(0.232351,0.303061),vec2(-0.426393,-0.075423),vec2(0.403917,-0.256939),vec2(-0.135102,0.502574),vec2(-0.257655,-0.496099),vec2(0.559008,0.204149),vec2(-0.581555,0.240057),vec2(0.280348,-0.599087),vec2(0.207170,0.660490),vec2(-0.624413,-0.361860),vec2(0.732507,-0.161040),vec2(-0.447037,0.635865),vec2(-0.103276,-0.796974),vec2(0.634014,0.534347),vec2(-0.853183,0.035282),vec2(0.622331,-0.619304),vec2(-0.041636,0.900426),vec2(-0.592151,-0.709594),vec2(0.938032,0.126210),vec2(-0.794792,0.552997),vec2(0.217182,-0.965401));
float sunlight(vec3 n){
	vec3 m=sunward*(pose*n), q=spot+m*.009;
	vec2 lean=m.xy/max(m.z,.15);
	float sum=0.;
	for(int i=0;i<24;i++){
		vec2 off=SPOTS[i]*grain;
		sum+=texture(shadow,vec3(q.xy*.5+.5+off,.5-.5*q.z+dot(lean,off)-.0025));
	}
	return sum/24.;
}
void main(){
	vec3 p=local, o=vec3(0.,0.,EYE)*pose, d=local-o;
	float far=length(d); d/=far;
	bool face=side>0;
	float round_=max(length(p.yz),1e-4), line=atan(p.z,p.y)/TAU*lines;
	vec3 n=face?vec3(side==1?-1.:1.,0.,0.):normalize(p), around=vec3(0.,-p.z,p.y)/round_, l=normalize(key*pose), seen=pose*local;
	float s=shade(p,n,-d,part,face,key*pose);
	float facing=dot(n,l), sun_=shaded>.001&&facing>0.?mix(1.,sunlight(n),smoothstep(0.,.22,facing)):1.;
	if(face)s*=mix(1.,mix(.30,.46,day)+.20*max(facing,0.)*sun_,shaded);
	else s*=mix(1.,mix(.30+.70*sun_,.46+.54*sun_,day),shaded);
	float parted=1.;
	if(face){
		float gap=side==1?p.x-cuts[min(part+1,int(last))].y:cuts[max(part-1,0)].x-p.x;
		parted=smoothstep(0.,.032,gap);
		s=mix(shade(p,normalize(p),-d,part,false,key*pose)*1.08,s,parted);
	}
	s*=power*(1.+.10*day);
	s=s<.62?s:.62+.28*(1.-exp(-(s-.62)/.28));
	s=mix(s,.11+.89*s,small);
	float hue=smoothstep(-.62,.72,dot(seen,vec3(.66,-.60,-.10)));
	if(face)s*=.90;
	s*=.83+.26*smoothstep(-.55,.85,dot(seen,vec3(-.42,.52,.74)));
	vec3 c;
	float across=length(vec2(dot(dFdx(p),around),dot(dFdy(p),around)))/round_/TAU*lines*density;
	float slope=dot(d,around)/(abs(dot(d,around))+max(-dot(d,n),.02)), sun=dot(l,around), wide;
	vec3 past=seen*before;
	float smear=abs(atan(past.z*p.y-past.y*p.z,past.y*p.y+past.z*p.z))/TAU*lines;
	wide=clamp(length(vec2(across*1.35,smear*.95)),1e-4,1.);
	c=vec3(0.);
	for(int i=0;i<8;i++)c+=slat(line+((float(i)+.5)*.125-.5)*wide,s,hue,slope,sun,wide*.125);
	c*=.125*mix(vec3(1.),vec3(.80,.76,1.20),smoothstep(.08,.60,across)*(1.-.45*small));
	if(!face)c*=mix(vec3(1.),mix(vec3(.80,.78,.86),vec3(.50,.48,1.05)*(.26+.62*pow(max(facing,0.),2.6)),smoothstep(.01,.11,p.x>0.?cuts[0].x-cuts[1].y:cuts[int(last)-1].x-cuts[int(last)].y)),smoothstep(.10,.80,across)*(1.-.5*small));
	c+=(1.-small)*edge(p,face,part)*parted*power*ramp(.80,hue)*(.05+.42*max(dot(normalize(p),l),0.)*(face?.6:sun_));
	c*=1.+day*vec3(.20,.26,.20);
	c=mix(c*12.92,1.055*pow(c,vec3(1./2.4))-.055,step(.0031308,c));
	c+=(fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5)/255.;
	color=vec4(c,1.)*glow;
}`;
const MOST = 9, AIR = .5, WAVE = .7;
const part = (x) => 1 - (1 - x) ** 3 * (1 + 3 * x * (1 - x) ** 2);
const cutsAt = (count, open) => {
	const full = 2 * AIR / (count - AIR);
	const gaps = Array.from({ length: count - 1 }, (_, index) => full * part(span(open * (1 + WAVE), index / (count - 2), WAVE)));
	const thick = (2 - gaps.reduce((sum, gap) => sum + gap, 0)) / count;
	let top = 1;

	return Array.from({ length: count }).flatMap((_, index) => {
		const high = top, low = index === count - 1 ? -1 : high - thick;
		top = low - (gaps[index] ?? 0);

		return [low, high];
	});
};
const buildMesh = () => {
	const AROUND = 240, corners = [], order = [];
	Array.from({ length: MOST }).forEach((_, part) => [[0, 8], [1, 1], [2, 1]].forEach(([side, steps]) => {
		const first = corners.length / 4;
		for (let step = 0; step <= steps; step++) for (let turned = 0; turned <= AROUND; turned++) {
			corners.push(step / steps, turned / AROUND, side, part);
			if (step === steps || turned === AROUND) continue;
			const at = first + step * (AROUND + 1) + turned, next = at + AROUND + 1;
			order.push(at, next, at + 1, at + 1, next, next + 1);
		}
	}));

	return { corners: new Float32Array(corners), order: new Uint32Array(order) };
};
const MESH = buildMesh();
const mix = (from, to, share) => from + (to - from) * share;
const span = (time, from, length) => Math.min(1, Math.max(0, (time - from) / length));
const settle = (x) => x === 1 ? 1 : 1 - 2 ** (-10 * x);
const fade = (x) => x * x * (3 - 2 * x);
const turn = (p, i, j, angle) => { const c = Math.cos(angle), s = Math.sin(angle), u = p[i], v = p[j]; p[i] = u * c - v * s; p[j] = u * s + v * c; };
const facingAt = (time, roll, sway) => [[1, 0, 0], [0, 1, 0]].map((p) => {
	turn(p, 0, 2, -.52 + Math.sin(time * .33) * .09 * sway - .09 * (sway - 1));
	turn(p, 0, 1, -.40 + Math.sin(time * .24 + 1) * .04 * sway);
	turn(p, 1, 2, -.20 + Math.sin(time * .28 + 2) * .05 * sway);
	turn(p, 0, 1, roll);

	return p;
});
const LIFE_AT = 1.75, RAMP = 1.5, SPEED = .19, STEP = .05;
const ripen = (x) => x * x * x * (x * (x * 6 - 15) + 10);
const tumbleAt = (time) => {
	const wave = Math.sin(-1.6 + time * .21 + .45 * Math.sin(time * .083));

	return { swing: .125 * time + .5 * Math.sin(time * .11) + .3 * (Math.sin(time * .173 + 1) - Math.sin(1)), tilt: .72 * wave * (.35 + .65 * wave * wave), turned: .13 * time };
};
const poseOf = ({ swing, tilt, turned }) => [[1, 0, 0], [0, 1, 0], [0, 0, 1]].flatMap((p) => {
	turn(p, 1, 2, turned);
	turn(p, 0, 2, tilt);
	turn(p, 0, 1, swing);

	return p;
});
const path = [0];
const alongPath = (distance) => {
	while (path.at(-1) <= distance) {
		const at = (path.length - 1) * STEP, from = poseOf(tumbleAt(at)), to = poseOf(tumbleAt(at + STEP));
		path.push(path.at(-1) + Math.hypot(...from.map((value, index) => value - to[index])) / Math.SQRT2);
	}
	let low = 0, high = path.length - 1;
	while (high - low > 1) { const middle = low + high >> 1; if (path[middle] <= distance) low = middle; else high = middle; }

	return (low + (distance - path[low]) / (path[high] - path[low])) * STEP;
};
const poseAt = (time, roll, sway) => {
	const since = Math.max(0, time - LIFE_AT), [axis, side] = facingAt(Math.min(time, LIFE_AT) + 1 - Math.exp(-since), roll, sway);
	const swing = Math.atan2(axis[1], axis[0]), tilt = Math.asin(axis[2]);
	turn(side, 0, 1, -swing);
	turn(side, 0, 2, -tilt);
	const life = tumbleAt(alongPath(SPEED * (since < RAMP ? since * since / (2 * RAMP) : since - RAMP / 2)));

	return poseOf({ turned: Math.atan2(side[2], side[1]) + life.turned, tilt: mix(tilt, life.tilt, ripen(span(since, 0, 8))), swing: swing + life.swing });
};
const keyAt = (angle) => {
	const p = [...KEY], length = Math.hypot(...p);
	turn(p, 0, 2, angle);

	return p.map((value) => value / length);
};
const TURN = .36;
const REST = { place: 0, roll: 0, radius: 1, glow: 1, power: 1, light: 0, open: 1 };
const SENSE_END = 4.8, CENTRIC_END = 8.87;
const senseFrom = (progress, place) => ({ away: (place - SENSE_END) * (1 - progress), edge: place });
const fromBelow = (time, begin) => ({ away: 0, edge: SENSE_END, drop: .46 * (1 - settle(span(time, begin, 1.15))), alpha: fade(span(time, begin, .75)) });
const passing = ({ travel, reveal, centricAt, rest, ...motion }) => (time) => {
	const place = mix(MIDDLE, 0, travel(time));

	return { place, sense: senseFrom(reveal(time), place), centric: fromBelow(time, centricAt), rest, ...motion };
};
const entryAt = passing({ travel: (time) => ripen(span(time, .35, 2.2)), reveal: (time) => ripen(span(time, .65, 2.05)), centricAt: 2.6, rest: 2.3 });
const scenarioAt = (time) => {
	const { place, sense, centric, rest } = entryAt(time), over = 1 - fade(span(time, rest, 1));

	return {
		sphere: { ...REST, place, roll: -place * TURN, radius: mix(.5, 1, 1 - (1 - span(time, 0, .9)) ** 4), glow: fade(span(time, 0, .4)), power: mix(.2, 1, fade(span(time, .05, .8))), light: -1.7 * (1 - ripen(span(time, 0, 1.9))), open: span(time, 1.45, 2.6) },
		sense, centric, over,
		ground: fade(span(time, .1, .7)) * (1 - fade(span(time, 1.95, 1.5))),
	};
};
const widths = new WeakMap();
const sizes = new ResizeObserver((entries) => {
	entries.forEach(({ target, contentRect }) => widths.set(target, contentRect.width));
	wake();
 });
const widthOf = (element) => {
	if (!widths.has(element)) { widths.set(element, element.clientWidth); sizes.observe(element); }

	return widths.get(element);
};
const NAMESPACE = "http://www.w3.org/2000/svg";
const GRADIENT_STEPS = [.9, 1.15, 1.45, 1.8, 2.2, 2.7, 3.3];
let gradients = 0;
const drawLetters = (host, name) => {
	const svg = document.createElementNS(NAMESPACE, "svg"), shape = document.createElementNS(NAMESPACE, "path"), gradient = document.createElementNS(NAMESPACE, "radialGradient");
	const id = `ink-${name}-${gradients++}`;
	const originX = WIDTH / 2 - MIDDLE, reach = GRADIENT_STEPS.at(-1);
	svg.setAttribute("viewBox", `0 0 ${WIDTH} ${HEIGHT}`);
	svg.setAttribute("aria-hidden", "true");
	Object.entries({ id, gradientUnits: "userSpaceOnUse", r: reach / .004, cy: (-.3418 + .22) / .004 }).forEach(([key, value]) => gradient.setAttribute(key, value));
	const stops = GRADIENT_STEPS.map((distance) => {
		const stop = document.createElementNS(NAMESPACE, "stop");
		stop.setAttribute("offset", distance / reach);
		gradient.append(stop);

		return stop;
	});
	shape.setAttribute("d", WORDS[name].join(""));
	shape.setAttribute("fill", `url(#${id})`);
	shape.setAttribute("transform", `translate(${originX} ${HEIGHT / 2 + .3418}) scale(.004) translate(-256 0)`);
	svg.append(gradient, shape);
	host.append(svg);

	return (x, colorAt) => {
		gradient.setAttribute("cx", (x / .004 + 256).toFixed(1));
		gradient.setAttribute("fx", (x / .004 + 256).toFixed(1));
		stops.forEach((stop, index) => stop.setAttribute("stop-color", colorAt(1 - fade(index / (stops.length - 1)))));
	};
};
const append = (host, className) => {
	const element = document.createElement("div");
	element.className = className;
	host.append(element);

	return element;
};
const blend = (from, to, share) => `rgb(${from.map((value, index) => Math.round(mix(value, to[index], share))).join(" ")})`;
const buildWord = (name, dark, day, shaded) => (scene, light) => {
	const word = append(scene, `word ${name}`), layer = append(word, "layer"), paint = drawLetters(layer, name);
	const ink = light ? day : dark, lit = light ? shaded : dark, shadow = light ? [16, 10, 62] : [6, 5, 16];

	return ({ [name]: { away, edge, alpha = 1, dusk = 0, drop = 0 }, over, sphere }) => {
		const unit = widthOf(scene) / WIDTH, left = (WIDTH / 2 - MIDDLE + edge) * unit;
		const base = lit.map((value, index) => mix(ink[index], value, over));
		paint(sphere.place - away + .1, (depth) => blend(base, shadow, depth * over * (light ? .95 : .97)));
		word.style.opacity = alpha.toFixed(3);
		word.style.clipPath = over > 0 || drop > .001 ? `inset(0 -30% -30% ${left.toFixed(2)}px)` : "";
		word.style.maskImage = dusk > .01 ? `linear-gradient(90deg,rgb(0 0 0/.12) ${left.toFixed(1)}px,rgb(0 0 0/.55) ${(left + dusk * .4 * unit).toFixed(1)}px,#000 ${(left + dusk * 1.3 * unit).toFixed(1)}px)` : "";
		layer.style.transform = `translate3d(${(away * unit).toFixed(2)}px,${(drop * unit).toFixed(2)}px,0)`;
	};
};
const buildCentric = buildWord("centric", [139, 147, 167], [122, 130, 150], [140, 147, 172]);
const buildSense = buildWord("sense", [245, 245, 247], [14, 15, 17], [104, 110, 146]);
const FLOOR = { left: -2.4, right: 2.9, top: .75, bottom: 2.05, tilt: .19, density: 170, height: 1.36 };
const paintFloor = () => {
	const canvas = document.createElement("canvas"), { left, right, top, bottom, tilt, density, height } = FLOOR;
	canvas.width = Math.round((right - left) * density);
	canvas.height = Math.round((bottom - top) * density);
	const context = canvas.getContext("2d"), image = context.createImageData(canvas.width, canvas.height);
	const layers = [[.10, .16], [.34, .20], [.85, .15], [2.1, .06]];
	for (let row = 0; row < canvas.height; row++) for (let column = 0; column < canvas.width; column++) {
		const x = left + column / density - .10, z = (top + row / density - height) / tilt, square = x * x + z * z;
		const strength = 1 - layers.reduce((light, [width, weight]) => light * (1 - weight * Math.exp(-square / width)), 1);
		const border = fade(span(x, left + .1, .9)) * fade(span(right - x, 0, .8)) * fade(span(row / canvas.height, 0, .2)) * fade(span(1 - row / canvas.height, 0, .25));
		const core = Math.exp(-square / .7);
		const color = [70, 74, 118].map((value, index) => mix(value, [24, 16, 104][index], core));
		const noise = (Math.sin(column * 12.9898 + row * 78.233) * 43758.5453 % 1) * 1.2;
		image.data.set([...color, strength * border * 255 + noise], (row * canvas.width + column) * 4);
	}
	context.putImageData(image, 0, 0);

	return canvas.toDataURL();
};
let floorImage;
const buildFloor = (lettered, small) => (scene) => {
	const floor = append(scene, "floor");
	floorImage ??= paintFloor();
	floor.style.background = `url(${floorImage}) 0 0/100% 100%`;

	floor.style.transformOrigin = `${((.10 - FLOOR.left) / (FLOOR.right - FLOOR.left) * 100).toFixed(1)}% ${((FLOOR.height - FLOOR.top) / (FLOOR.bottom - FLOOR.top) * 100).toFixed(1)}%`;

	return ({ ground, sphere }) => {
		const unit = lettered ? widthOf(scene) / WIDTH : widthOf(scene) * .417;
		const x = lettered ? WIDTH / 2 - MIDDLE + sphere.place : .5 / .417, y = lettered ? HEIGHT / 2 : .5 / .417;
		floor.style.width = `${((FLOOR.right - FLOOR.left) * unit).toFixed(1)}px`;
		floor.style.height = `${((FLOOR.bottom - FLOOR.top) * unit).toFixed(1)}px`;
		floor.style.display = ground > 0 ? "" : "none";
		floor.style.opacity = (ground * (small ? .7 : 1)).toFixed(3);
		floor.style.transform = `translate3d(${((x + FLOOR.left) * unit).toFixed(2)}px,${((y + FLOOR.top) * unit).toFixed(2)}px,0)`;
	};
};
const sunwardAt = (key) => {
	const length = Math.hypot(key[0], key[2]), side = [key[2] / length, 0, -key[0] / length];
	const up = [key[1] * side[2] - key[2] * side[1], key[2] * side[0] - key[0] * side[2], key[0] * side[1] - key[1] * side[0]];

	return [0, 1, 2].flatMap((axis) => [side[axis], up[axis], key[axis]]);
};
const openSurface = (canvas, shadow = 2048) => {
	const gl = canvas.getContext("webgl2", { alpha: true, antialias: true });
	if (!gl) return null;
	const link = (vertex, fragment) => {
		const program = gl.createProgram();
		[[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]].forEach(([type, source]) => {
			const shader = gl.createShader(type);
			gl.shaderSource(shader, source);
			gl.compileShader(shader);
			if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(shader));
			gl.attachShader(program, shader);
		});
		gl.linkProgram(program);
		if (!gl.getProgramParameter(program, gl.LINK_STATUS)) console.error(gl.getProgramInfoLog(program));
		const places = {};
	
		return { program, at: (name) => places[name] ??= gl.getUniformLocation(program, name) };
	};
	const pieces = link(BODY, MATTER), caster = link(BODY, CAST), corners = gl.createVertexArray();
	gl.bindVertexArray(corners);
	gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
	gl.bufferData(gl.ARRAY_BUFFER, MESH.corners, gl.STATIC_DRAW);
	gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer());
	gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, MESH.order, gl.STATIC_DRAW);
	gl.enableVertexAttribArray(0);
	gl.vertexAttribPointer(0, 4, gl.FLOAT, false, 0, 0);
	const depth = gl.createTexture(), dark = gl.createFramebuffer();
	gl.bindTexture(gl.TEXTURE_2D, depth);
	gl.texStorage2D(gl.TEXTURE_2D, 1, gl.DEPTH_COMPONENT24, shadow, shadow);
	[[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_COMPARE_MODE, gl.COMPARE_REF_TO_TEXTURE], [gl.TEXTURE_COMPARE_FUNC, gl.LEQUAL], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]].forEach(([name, value]) => gl.texParameteri(gl.TEXTURE_2D, name, value));
	gl.bindFramebuffer(gl.FRAMEBUFFER, dark);
	gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, depth, 0);
	gl.drawBuffers([gl.NONE]);
	gl.bindFramebuffer(gl.FRAMEBUFFER, null);

	return { gl, pieces, caster, dark, corners, shadow };
};
const SMALL_SWAY = 2.2, SHUTTER = 1 / 60;
let quality = 1;
const buildSphere = (host, { lettered, light, small, discs, lines, carved }) => {
	const canvas = document.createElement("canvas");
	host.append(canvas);
	const surface = openSurface(canvas, small ? 1024 : 2048);
	if (!surface) return null;
	const { gl, pieces, caster, dark, corners, shadow } = surface;

	const draw = (sphere, time, rolled) => {
		const ratio = Math.min(3, Math.max(2, devicePixelRatio)) * (small ? 2 : quality), wide = widthOf(host), width = Math.round(wide * ratio), height = Math.round(wide * ratio * (lettered ? HEIGHT / WIDTH : 1));
		if (canvas.width !== width || canvas.height !== height) {
			canvas.width = width;
			canvas.height = height;
		}
		const { place, roll, light: angle, open, ...values } = sphere, pose = poseAt(time, roll, small ? SMALL_SWAY : 1), before = poseAt(Math.max(0, time - SHUTTER), rolled, small ? SMALL_SWAY : 1), { program, at } = pieces;
		gl.viewport(0, 0, width, height);
		gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
		gl.useProgram(program);
		gl.bindVertexArray(corners);
		Object.entries({ ...values, unit: lettered ? width / WIDTH : width * .417, lines, small: small ? 1 : 0, carved, day: light ? 1 : 0, density: ratio / devicePixelRatio }).forEach(([name, value]) => gl.uniform1f(at(name), value));
		gl.uniform2f(at("size"), width, height);
		gl.uniform2f(at("middle"), lettered ? MIDDLE : 0, 0);
		gl.uniform2f(at("place"), lettered ? place : 0, 0);
		gl.uniform3fv(at("key"), keyAt(angle));
		gl.uniformMatrix3fv(at("pose"), false, pose);
		gl.uniformMatrix3fv(at("before"), false, before);
		const sunward = sunwardAt(keyAt(angle)), cuts = cutsAt(discs, open), last = discs - 1, moment = `${time} ${discs}`;
		const assemble = ({ program: active, at: where }, casting) => {
			gl.useProgram(active);
			Object.entries({ radius: sphere.radius, last, casting }).forEach(([name, value]) => gl.uniform1f(where(name), value));
			gl.uniformMatrix3fv(where("pose"), false, pose);
			gl.uniformMatrix3fv(where("sunward"), false, sunward);
			gl.uniform2fv(where("cuts"), cuts);
			const share = MESH.order.length / MOST;
			for (let step = 0; step <= last; step++) gl.drawElements(gl.TRIANGLES, share, gl.UNSIGNED_INT, (pose[2] > 0 ? step : last - step) * share * 4);
		};
		gl.enable(gl.DEPTH_TEST);
		if (surface.casted !== moment) {
			surface.casted = moment;
			gl.bindFramebuffer(gl.FRAMEBUFFER, dark);
			gl.viewport(0, 0, shadow, shadow);
			gl.clear(gl.DEPTH_BUFFER_BIT);
			assemble(caster, 1);
			gl.bindFramebuffer(gl.FRAMEBUFFER, null);
			gl.viewport(0, 0, width, height);
		}
		gl.useProgram(program);
		gl.uniform1f(at("shaded"), 1);
		gl.uniform1f(at("grain"), (small ? .020 : .017) * (light ? 1.7 : 1));
		assemble(pieces, 0);
	};

	return { canvas, draw, release: () => gl.getExtension("WEBGL_lose_context")?.loseContext() };
};
const SETTLED = scenarioAt(9), WARM_UP = 3, LONGEST_STEP = 1 / 30, SLOW = 21, CALM = 40;
const LOGO_DETAIL = { small: { discs: 9, lines: 72, carved: .54 }, large: { discs: 9, lines: 136, carved: .60 } };
const MARK_DETAIL = { small: { discs: 9, lines: 72, carved: .54 }, large: { discs: 9, lines: 184, carved: .62 } };
const SMALL_SPHERE = 110;
const players = new Set();
let pending = 0, last = null, warm = 0, slow = 0, spent = 0, counted = 0, steady = false, previous = { average: Infinity, quality: 1 };
const adapt = (elapsed) => {
	if (elapsed > 250 || steady) return;
	slow += elapsed > SLOW ? 1 : -.5;
	spent += elapsed;
	counted++;
	if (slow <= 0) slow = spent = counted = 0;
	if (slow < CALM) return;
	const average = spent / counted;
	slow = spent = counted = 0;
	if (average > .92 * previous.average) {
		quality = previous.quality;
		steady = true;
		return;
	}
	previous = { average, quality };
	quality = Math.max(.6, quality * .8);
	steady = quality === .6;
};
const frame = (now) => {
	pending = 0;
	const elapsed = last === null ? 0 : now - last, active = [...players].filter((player) => player.visible);
	const running = active.some((player) => !player.paused);
	last = running ? now : null;
	if (warm < WARM_UP) warm++;
	else if (running) adapt(elapsed);
	active.forEach((player) => {
		if (!player.paused && warm >= WARM_UP) player.time += Math.min(LONGEST_STEP, elapsed / 1000);
		player.draw();
	});
	if (running) wake();
};
const wake = () => { pending ||= requestAnimationFrame(frame); };
document.addEventListener("visibilitychange", () => { last = null; });

const createPlayer = (host, { lettered, light }) => {
	const sphereWidth = host.clientWidth * (lettered ? 2 / WIDTH : .834), small = sphereWidth < SMALL_SPHERE;
	const detail = (lettered ? LOGO_DETAIL : MARK_DETAIL)[small ? "small" : "large"];
	const parts = [...(light ? [buildFloor(lettered, small)] : []), ...(lettered ? [buildCentric, buildSense] : [])].map((build) => build(host, light));
	const sphere = buildSphere(host, { ...detail, lettered, light, small });
	if (!sphere) return null;
	let painted = "";
	const drawAt = (time) => {
		const state = lettered ? scenarioAt(time) : SETTLED, earlier = lettered ? scenarioAt(Math.max(0, time - SHUTTER)) : SETTLED;
		sphere.draw(state.sphere, time, earlier.sphere.roll);
		const { sphere: { place }, ...words } = state, looks = JSON.stringify([place, words, widthOf(host)]);
		if (looks === painted) return;
		painted = looks;
		parts.forEach((draw) => draw(state));
	};
	const player = { time: 0, paused: false, visible: true, draw: () => drawAt(player.time) };
	const sight = new IntersectionObserver(([entry]) => {
		player.visible = entry.isIntersecting;
		wake();
	}, { rootMargin: "100px" });
	sight.observe(host);
	player.canvas = sphere.canvas;
	player.close = () => {
		players.delete(player);
		sight.disconnect();
		sizes.unobserve(host);
		sphere.release();
	};
	// Compiles the shaders before the clock starts, so the first visible frames do not stutter.
	drawAt(WARM_UP);
	players.add(player);
	wake();

	return player;
};

const STYLE = `
:host { display: block; width: 100%; }
:host([hidden]) { display: none; }
.scene { position: relative; aspect-ratio: ${WIDTH} / ${HEIGHT}; }
.scene.mark { aspect-ratio: 1; }
.scene canvas, .scene svg { position: absolute; inset: 0; width: 100%; height: 100%; display: block; overflow: visible; }
.word, .layer { position: absolute; inset: 0; }
.layer { will-change: transform, opacity; }
.floor { position: absolute; left: 0; top: 0; pointer-events: none; will-change: transform, opacity; }
.still { position: absolute; display: block; }
.scene:not(.mark) .still { left: 9.14%; top: 50%; width: 85.34%; transform: translateY(-50%); }
.mark .still { inset: 0; width: 100%; height: 100%; }`;
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
const stillOf = (variant, theme) => new URL(variant === "mark" ? `../mark/mark-${theme}.png` : `../logo/sensecentric-${theme}.svg`, import.meta.url).href;

export class SensecentricLogo extends HTMLElement {
	static observedAttributes = ["theme", "variant"];

	#player = null;
	#scene = null;
	#onMotionChange = () => this.#render();

	connectedCallback() {
		if (!this.shadowRoot) this.attachShadow({ mode: "open" });
		if (!this.hasAttribute("role")) this.setAttribute("role", "img");
		if (!this.hasAttribute("aria-label")) this.setAttribute("aria-label", "sensecentric");
		reducedMotion.addEventListener("change", this.#onMotionChange);
		this.#render();
	}

	disconnectedCallback() {
		reducedMotion.removeEventListener("change", this.#onMotionChange);
		this.#close();
	}

	attributeChangedCallback(name, before, after) {
		if (this.isConnected && this.shadowRoot && before !== after) this.#render(this.currentTime);
	}

	get theme() { return this.getAttribute("theme") === "light" ? "light" : "dark"; }
	set theme(value) { this.setAttribute("theme", value); }

	get variant() { return this.getAttribute("variant") === "mark" ? "mark" : "logo"; }
	set variant(value) { this.setAttribute("variant", value); }

	get paused() { return this.#player?.paused ?? true; }

	get currentTime() { return this.#player?.time ?? 0; }
	set currentTime(seconds) {
		if (!this.#player) return;
		this.#player.time = Math.max(0, Number(seconds) || 0);
		this.#player.draw();
	}

	play() {
		if (!this.#player) return;
		this.#player.paused = false;
		wake();
	}

	pause() {
		if (this.#player) this.#player.paused = true;
	}

	#close() {
		this.#player?.close();
		this.#player = null;
	}

	#render(time = 0) {
		const paused = this.#player?.paused ?? false;
		this.#close();
		const style = document.createElement("style");
		style.textContent = STYLE;
		this.#scene = document.createElement("div");
		this.#scene.className = `scene ${this.variant}`;
		this.shadowRoot.replaceChildren(style, this.#scene);
		if (reducedMotion.matches) return this.#showStill();
		this.#player = createPlayer(this.#scene, { lettered: this.variant === "logo", light: this.theme === "light" });
		if (!this.#player) return this.#showStill();
		this.#player.time = time;
		this.#player.paused = paused;
		const player = this.#player;
		player.canvas.addEventListener("webglcontextlost", () => {
			if (this.#player !== player) return;
			this.#close();
			this.#showStill();
		});
	}

	#showStill() {
		const image = document.createElement("img");
		image.className = "still";
		image.alt = "";
		image.src = stillOf(this.variant, this.theme);
		this.#scene.replaceChildren(image);
	}
}

if (!customElements.get("sensecentric-logo")) customElements.define("sensecentric-logo", SensecentricLogo);
