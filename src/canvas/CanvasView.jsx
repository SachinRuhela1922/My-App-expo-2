import React from 'react';
import { View, Text, TextInput, Image, Pressable, ScrollView, Linking, useWindowDimensions } from 'react-native';

function Widget({ c }) {
  const head = c.title ? <Text style={{ fontWeight: '700', fontSize: 14, color: '#0F172A', marginBottom: 6 }}>{c.title}</Text> : null;
  const muted = { fontSize: 12, color: '#64748B' };
  let body = null;
  if (c.kind === 'table') {
    body = [c.columns, ...c.rows].map((row, i) => (
      <View key={i} style={{ flexDirection: 'row', borderBottomWidth: 1, borderColor: '#E2E8F0', paddingVertical: 5 }}>
        {row.map((cell, j) => <Text key={j} numberOfLines={1} style={{ flex: 1, fontSize: 12, fontWeight: i ? '400' : '700', color: '#0F172A' }}>{cell}</Text>)}
      </View>
    ));
  } else if (c.kind === 'bars') {
    const max = Math.max(1, ...c.bars.map((b) => b.value));
    body = c.bars.map((b, i) => (
      <View key={i} style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 6 }}>
        <Text numberOfLines={1} style={{ width: 70, ...muted }}>{b.label}</Text>
        <View style={{ flex: 1, height: 10, backgroundColor: '#E2E8F0', borderRadius: 5 }}><View style={{ width: (b.value / max) * 100 + '%', height: 10, backgroundColor: '#2563EB', borderRadius: 5 }} /></View>
        <Text style={{ width: 52, textAlign: 'right', ...muted }}>{b.value}</Text>
      </View>
    ));
  } else if (c.kind === 'progress') {
    body = (
      <View>
        <View style={{ height: 10, backgroundColor: '#E2E8F0', borderRadius: 5 }}><View style={{ width: c.value + '%', height: 10, backgroundColor: '#2563EB', borderRadius: 5 }} /></View>
        <Text style={{ marginTop: 4, ...muted }}>{c.value}%</Text>
      </View>
    );
  } else if (c.kind === 'list') {
    body = c.items.map((it, i) => (
      <View key={i} style={{ paddingVertical: 6, borderBottomWidth: 1, borderColor: '#F1F5F9' }}>
        <Text style={{ fontSize: 13, color: '#0F172A' }}>{it.title}</Text>
        {it.note ? <Text numberOfLines={2} style={muted}>{it.note}</Text> : null}
      </View>
    ));
  } else {
    body = (
      <View>
        {c.subtitle ? <Text style={muted}>{c.subtitle}</Text> : null}
        {c.button ? <Text style={{ marginTop: 8, alignSelf: 'flex-start', backgroundColor: '#2563EB', color: '#FFFFFF', fontWeight: '700', paddingVertical: 8, paddingHorizontal: 14, borderRadius: 10, overflow: 'hidden' }}>{c.button}</Text> : null}
      </View>
    );
  }
  return (
    <ScrollView nestedScrollEnabled style={{ flex: 1 }} contentContainerStyle={{ padding: 10 }}>
      {head}
      {body}
    </ScrollView>
  );
}
import Svg, { SvgXml, Defs, LinearGradient, RadialGradient, Stop, Rect } from 'react-native-svg';
import { useOryqenState } from '../state/store';

const FIT = { cover: 'cover', contain: 'contain', stretch: 'stretch' };
const SERIF = { serif: 'serif', mono: 'monospace', condensed: 'sans-serif-condensed' };

function Gradient({ g }) {
  const a = (g.angle * Math.PI) / 180;
  const x = Math.sin(a) / 2, y = -Math.cos(a) / 2;
  return (
    <Svg width="100%" height="100%" style={{ position: 'absolute' }}>
      <Defs>
        {g.type === 'radial' ? (
          <RadialGradient id="g" cx="50%" cy="50%" r="70%"><Stop offset="0" stopColor={g.from} /><Stop offset="1" stopColor={g.to} /></RadialGradient>
        ) : (
          <LinearGradient id="g" x1={0.5 - x} y1={0.5 - y} x2={0.5 + x} y2={0.5 + y}><Stop offset="0" stopColor={g.from} /><Stop offset="1" stopColor={g.to} /></LinearGradient>
        )}
      </Defs>
      <Rect x="0" y="0" width="100%" height="100%" fill="url(#g)" />
    </Svg>
  );
}

const picture = (images, src) => images[src] || { uri: src };
const SIDE = { start: 'flex-start', left: 'flex-start', center: 'center', end: 'flex-end', right: 'flex-end' };

function boxStyleOf(b) {
  const s = {};
  if (b.direction) s.flexDirection = b.direction;
  if (b.wrap) s.flexWrap = 'wrap';
  if (b.justify) s.justifyContent = b.justify;
  if (b.align) s.alignItems = b.align;
  if (b.gap) s.gap = b.gap;
  if (b.padding) { s.paddingTop = b.padding[0]; s.paddingRight = b.padding[1]; s.paddingBottom = b.padding[2]; s.paddingLeft = b.padding[3]; }
  if (b.margin) { s.marginTop = b.margin[0]; s.marginRight = b.margin[1]; s.marginBottom = b.margin[2]; s.marginLeft = b.margin[3]; }
  if (b.fill) s.backgroundColor = b.fill;
  if (b.radius) s.borderRadius = b.radius;
  if (b.border) { s.borderWidth = b.border.width; s.borderColor = b.border.color; s.borderStyle = b.border.style; }
  if (b.shadow) Object.assign(s, { shadowColor: '#0F172A', shadowOpacity: 0.12, shadowRadius: b.shadow.blur / 2, shadowOffset: { width: b.shadow.x, height: b.shadow.y }, elevation: 3 });
  if (b.width) s.width = b.width;
  if (b.height) s.height = b.height;
  return s;
}

function Leaf({ c, font, images, run, resolveText }) {
  const f = font || {};
  if (c.kind === 'text') {
    return <Text style={{ fontSize: f.size, fontWeight: String(f.weight), color: f.color, textAlign: f.align, fontFamily: SERIF[f.family], textDecorationLine: f.decoration || 'none' }}>{resolveText(c.text)}</Text>;
  }
  if (c.kind === 'button') {
    return (
      <Pressable disabled={!c.action} onPress={() => run(c.action)} style={{
        flexDirection: 'row', gap: 8, alignItems: 'center', justifyContent: 'center', alignSelf: c.full ? 'stretch' : 'flex-start', overflow: 'hidden',
        paddingVertical: 12, paddingHorizontal: 16, borderRadius: c.radius, backgroundColor: c.fill || 'transparent', borderWidth: c.border ? 1.5 : 0, borderColor: c.border || 'transparent',
      }}>
        {c.gradient && <Gradient g={c.gradient} />}
        {c.xml ? <SvgXml xml={c.xml} width={18} height={18} /> : null}
        <Text style={{ fontSize: c.size, fontWeight: '700', color: c.color }}>{resolveText(c.text)}</Text>
      </Pressable>
    );
  }
  if (c.kind === 'icon') {
    const pad = c.back ? c.size * 0.35 : 0;
    return <View style={{ alignSelf: SIDE[c.align], padding: pad, borderRadius: 999, backgroundColor: c.back || 'transparent' }}><SvgXml xml={c.xml} width={c.size} height={c.size} /></View>;
  }
  if (c.kind === 'image') {
    return c.image
      ? <Image source={picture(images, c.image)} resizeMode={FIT[c.fit] || 'cover'} style={{ width: '100%', height: c.height, borderRadius: c.radius }} />
      : <View style={{ height: c.height, borderRadius: c.radius, backgroundColor: '#E2E8F0' }} />;
  }
  if (c.kind === 'avatar') {
    return (
      <View style={{ alignSelf: SIDE[c.align], width: c.size, height: c.size, borderRadius: c.round ? c.size / 2 : c.size * 0.22, overflow: 'hidden', backgroundColor: c.color, alignItems: 'center', justifyContent: 'center' }}>
        {c.image ? <Image source={picture(images, c.image)} style={{ width: c.size, height: c.size }} /> : <Text style={{ color: '#FFFFFF', fontWeight: '700', fontSize: c.size * 0.38 }}>{c.initials}</Text>}
      </View>
    );
  }
  if (c.kind === 'badge') {
    return <Text style={{ alignSelf: SIDE[c.align], overflow: 'hidden', backgroundColor: c.fill, color: c.color, fontSize: 12, fontWeight: '700', paddingVertical: 4, paddingHorizontal: 10, borderRadius: 99 }}>{c.text}</Text>;
  }
  if (c.kind === 'divider') return <View style={{ marginVertical: c.space, marginHorizontal: 16, borderTopWidth: c.thickness, borderColor: c.color }} />;
  if (c.kind === 'spacer') return <View style={{ height: c.height }} />;
  if (c.kind === 'input') {
    return <TextInput placeholder={c.placeholder} style={{ height: 48, borderWidth: 1, borderColor: '#CBD5E1', borderRadius: 12, paddingHorizontal: 14, backgroundColor: '#FFFFFF', color: '#0F172A' }} />;
  }
  return <Widget c={c} />;
}

function Node({ n, images, run, resolveText, share }) {
  const style = [boxStyleOf(n.box), share ? { width: share } : null];
  const body = (
    <>
      {n.box.gradient && <Gradient g={n.box.gradient} />}
      {n.box.image ? <Image source={picture(images, n.box.image)} style={{ position: 'absolute', width: '100%', height: '100%' }} /> : null}
      {n.content ? <Leaf c={n.content} font={n.content.font || n.font} images={images} run={run} resolveText={resolveText} /> : null}
      {n.children.map((child, i) => (
        <Node key={i} n={child} images={images} run={run} resolveText={resolveText}
          share={n.box.columns ? (100 / n.box.columns - 3) + '%' : n.box.direction === 'row' && !child.box.width ? 'auto' : null} />
      ))}
    </>
  );
  return n.action && n.content?.kind !== 'button'
    ? <Pressable onPress={() => run(n.action)} style={style}>{body}</Pressable>
    : <View style={style}>{body}</View>;
}

export default function CanvasView({ data, images, navigate, goBack, handleAction, openOverlay, embedded }) {
  const { setState, incState, stateValue, emitEvent, resolveText } = useOryqenState();
  const scale = (useWindowDimensions().width - (embedded ? 48 : 0)) / data.width;

  const run = (a) => {
    const scope = a.scope || 'app';
    if (a.type === 'popup' || a.type === 'sheet') openOverlay(a.screen, a.type);
    else if (['tab', 'screen', 'navigate'].includes(a.type)) navigate(a.screen);
    else if (a.type === 'back') goBack();
    else if (a.type === 'url') Linking.openURL(a.url);
    else if (a.type === 'phone') Linking.openURL('tel:' + a.value);
    else if (a.type === 'email') Linking.openURL('mailto:' + a.value);
    else if (a.type === 'incrementState') incState(scope, a.key, a.delta ?? 1);
    else if (a.type === 'setState') setState(scope, a.key, a.value ?? '');
    else if (a.type === 'toggleState') setState(scope, a.key, !stateValue(scope, a.key));
    else if (a.type === 'emitEvent') emitEvent(a.event);
    else handleAction(a);
  };

  const content = (el) => {
    const c = el.content, f = el.font;
    if (!c) return null;
    if (c.kind === 'node') return <Node n={c.node} images={images} run={run} resolveText={resolveText} />;
    if (el.widget) return <Widget c={c} />;
    if (c.kind === 'icon') {
      return <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}><SvgXml xml={c.xml} width={c.size} height={c.size} /></View>;
    }
    if (c.kind === 'input') {
      return <TextInput placeholder={c.placeholder} style={{ flex: 1, borderWidth: 1, borderColor: '#CBD5E1', borderRadius: 12, paddingHorizontal: 14, backgroundColor: '#FFFFFF', color: '#0F172A' }} />;
    }
    return (
      <Text style={{
        fontSize: f.size, fontWeight: String(f.weight), color: f.color, textAlign: f.align, lineHeight: f.size * f.lineHeight,
        letterSpacing: f.letterSpacing, fontStyle: f.italic ? 'italic' : 'normal', textTransform: f.transform,
        textDecorationLine: f.decoration, fontFamily: SERIF[f.family],
      }}>{resolveText(c.text)}</Text>
    );
  };

  return (
    <ScrollView style={{ flex: 1, backgroundColor: data.background }}>
      <View style={{ height: data.height * scale, overflow: 'hidden' }}>
        <View style={{ width: data.width, height: data.height, transform: [{ scale }], transformOrigin: 'top left' }}>
          {data.elements.map((el, i) => (
            <Pressable key={i} disabled={!el.action} onPress={() => run(el.action)}
              style={{
                position: 'absolute', left: el.x, top: el.y, width: el.w, height: el.h, zIndex: el.z, opacity: el.opacity,
                transform: [{ rotate: el.r + 'deg' }],
                shadowColor: '#0F172A', shadowOpacity: el.shadow ? 0.22 : 0, elevation: el.shadow ? 6 : 0,
                shadowRadius: el.shadow ? el.shadow.blur / 2 : 0, shadowOffset: { width: el.shadow?.x || 0, height: el.shadow?.y || 0 },
                borderRadius: el.radius, backgroundColor: el.fill || 'transparent',
              }}>
              <View style={{
                flex: 1, borderRadius: el.radius, overflow: 'hidden', justifyContent: el.center ? 'center' : 'flex-start',
                paddingTop: el.padding[0], paddingRight: el.padding[1], paddingBottom: el.padding[2], paddingLeft: el.padding[3],
                borderWidth: el.border?.width || 0, borderColor: el.border?.color, borderStyle: el.border?.style === 'double' ? 'solid' : el.border?.style,
              }}>
                {el.gradient && <Gradient g={el.gradient} />}
                {el.image && (
                  <Image source={images[el.image] || { uri: el.image }} resizeMode={FIT[el.fit] || 'cover'}
                    style={{ position: 'absolute', width: '100%', height: '100%' }} />
                )}
                {content(el)}
              </View>
            </Pressable>
          ))}
        </View>
      </View>
    </ScrollView>
  );
}
