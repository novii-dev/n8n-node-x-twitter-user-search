import { IExecuteFunctions, INodeProperties } from 'n8n-workflow';

function getFixedCollectionParam(
	context: IExecuteFunctions,
	paramName: string,
	itemIndex: number,
	optionName: string,
	transformType: 'passthrough' | 'mapValues',
): Record<string, any> {
	const param = context.getNodeParameter(paramName, itemIndex, {}) as { [key: string]: any[] };
	if (!param?.[optionName]?.length) return {};

	let result = param[optionName];
	if (transformType === 'mapValues') {
		result = result.map((item: any) => item.value).filter((value: any) => value !== '');
	}
	return result.length ? { [paramName]: result } : {};
}

function getOptionalParam(context: IExecuteFunctions, paramName: string, itemIndex: number): Record<string, any> {
	const value = context.getNodeParameter(paramName, itemIndex);
	return value !== undefined && value !== null && value !== '' ? { [paramName]: value } : {};
}

function getOptionalNumberParam(context: IExecuteFunctions, paramName: string, itemIndex: number): Record<string, any> {
	const value = context.getNodeParameter(paramName, itemIndex);
	return typeof value === 'number' && value !== 0 ? { [paramName]: value } : {};
}

export function buildActorInput(context: IExecuteFunctions, itemIndex: number): Record<string, any> {
	return {
		// Search terms (searchTerms)
		...getFixedCollectionParam(context, 'searchTerms', itemIndex, 'values', 'mapValues'),
		// Maximum number of users per search term (maxItems)
		maxItems: context.getNodeParameter('maxItems', itemIndex),
		// Minimum followers (minFollowers)
		...getOptionalNumberParam(context, 'minFollowers', itemIndex),
		// Maximum followers (maxFollowers)
		...getOptionalNumberParam(context, 'maxFollowers', itemIndex),
		// Only verified users (onlyVerified)
		onlyVerified: context.getNodeParameter('onlyVerified', itemIndex),
		// Custom map function (customMapFunction)
		...getOptionalParam(context, 'customMapFunction', itemIndex),
	};
}

const authenticationProperties: INodeProperties[] = [
	{
		displayName: 'Authentication',
		name: 'authentication',
		type: 'options',
		options: [
			{
				name: 'API Key',
				value: 'apifyApi',
			},
			{
				name: 'OAuth2',
				value: 'apifyOAuth2Api',
			},
		],
		default: 'apifyApi',
		description: 'Choose which authentication method to use',
	},
];

export const actorProperties: INodeProperties[] = [
  {
    "displayName": "Search terms",
    "name": "searchTerms",
    "description": "Keywords to search users for, for example a name, a handle or a topic. Empty and duplicate terms are ignored.",
    "required": false,
    "default": {},
    "type": "fixedCollection",
    "typeOptions": {
      "multipleValues": true
    },
    "options": [
      {
        "name": "values",
        "displayName": "Values",
        "values": [
          {
            "displayName": "Value",
            "name": "value",
            "type": "string",
            "default": "",
            "placeholder": "elonmusk"
          }
        ]
      }
    ]
  },
  {
    "displayName": "Maximum number of users per search term",
    "name": "maxItems",
    "description": "Maximum number of users for EACH search term. To limit the whole run, use the maximum charged results or maximum cost in the run options. Default: 50.",
    "required": false,
    "default": 20,
    "type": "number",
    "typeOptions": {
      "minValue": 0
    }
  },
  {
    "displayName": "Minimum followers",
    "name": "minFollowers",
    "description": "Only return users with at least this many followers. Users are filtered before they are saved and charged. To keep runs short, at most 5 times \"maxItems\" users are checked per search term, so a strict filter can return fewer users than \"maxItems\".",
    "required": false,
    "default": 0,
    "type": "number",
    "typeOptions": {
      "minValue": 0
    }
  },
  {
    "displayName": "Maximum followers",
    "name": "maxFollowers",
    "description": "Only return users with at most this many followers. Same scan limit as \"minFollowers\".",
    "required": false,
    "default": 0,
    "type": "number",
    "typeOptions": {
      "minValue": 0
    }
  },
  {
    "displayName": "Only verified users",
    "name": "onlyVerified",
    "description": "Only return verified users (blue verified or legacy verified). Same scan limit as \"minFollowers\".",
    "required": false,
    "default": false,
    "type": "boolean"
  },
  {
    "displayName": "Custom map function",
    "name": "customMapFunction",
    "description": "Function that takes each of the objects as argument and returns data that will be mapped by the function itself. It runs in an isolated process with plain JavaScript only (no modules, timers, Buffer or import). See the README for the available globals. This function is not intended for filtering, please don't use it for filtering purposes or you will get banned automatically.",
    "required": false,
    "default": "",
    "placeholder": "(object) => { return {...object} }",
    "type": "string",
    "typeOptions": {
      "rows": 5
    }
  }
];

export const properties: INodeProperties[] = [...actorProperties, ...authenticationProperties];
